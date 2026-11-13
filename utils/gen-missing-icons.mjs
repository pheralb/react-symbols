#!/usr/bin/env node

import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { optimize } from "svgo";
import * as prettier from "prettier";
import { transform } from "@svgr/core";
import svgrJsx from "@svgr/plugin-jsx";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN ?? "";

const ROOT = join(import.meta.dirname, "..");
const REPO = "miguelsolorio/vscode-symbols";
const BRANCH = "main";
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/refs/heads/${BRANCH}`;
const THEME_URL = `${RAW_BASE}/src/symbol-icon-theme.json`;
const TREE_URL = `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`;

const TARGETS = {
  files: {
    remoteDir: "src/icons/files",
    localDir: join(ROOT, "library/src/library"),
  },
  folders: {
    remoteDir: "src/icons/folders",
    localDir: join(ROOT, "library/src/library/folders"),
  },
};

const ALIASES = {
  c: "cLang",
  "expressive-code": "expressive",
  gatsby: "gatsbyjs",
  gdignore: "godotIgnore",
  gdproject: "godotProject",
  gdscript: "godotScript",
  gdshader: "godotShader",
  mongo: "mongodb",
  ocaml: "ocalm",
  react: "reactjs",
  severless: "serverless",
  ts: "typescript",
  v: "vlang",
  "folder-mongo": "folderMongoDB",
};

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const only = args.find((a) => a.startsWith("--only="))?.split("=")[1];
if (only && !(only in TARGETS)) {
  console.error(`X - Invalid --only value "${only}". Use: files | folders`);
  process.exit(1);
}
const kinds = only ? [only] : Object.keys(TARGETS);

const normalize = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

const toPascalCase = (name) => {
  const pascal = name
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
  return /^[0-9]/.test(pascal) ? `Icon${pascal}` : pascal;
};

const toCamelCase = (name) => {
  const pascal = toPascalCase(name);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
};

async function fetchOk(url, init) {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} - ${url}`);
  return res;
}

async function listRemoteIcons() {
  const result = Object.fromEntries(kinds.map((k) => [k, new Set()]));
  const collect = (path) => {
    const fullPath = path.replace(/^\.\//, "src/");
    for (const kind of kinds) {
      const prefix = `${TARGETS[kind].remoteDir}/`;
      const file = fullPath.slice(prefix.length);
      if (
        fullPath.startsWith(prefix) &&
        file.endsWith(".svg") &&
        !file.includes("/")
      ) {
        result[kind].add(file.slice(0, -4));
      }
    }
  };

  try {
    const headers = { Accept: "application/vnd.github+json" };
    if (GITHUB_TOKEN) headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
    const { tree } = await (await fetchOk(TREE_URL, { headers })).json();
    for (const { path, type } of tree) if (type === "blob") collect(path);
  } catch (error) {
    console.warn(`|- ! GitHub API failed (${error.message}).`);
    console.warn("|- Falling back to symbol-icon-theme.json...");
    const theme = await (await fetchOk(THEME_URL)).json();
    for (const { iconPath } of Object.values(theme.iconDefinitions)) {
      collect(iconPath);
    }
  }

  return result;
}

const listLocalIcons = (dir) =>
  readdirSync(dir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.slice(0, -4));

const svgrTemplate = (variables, { tpl }) => tpl`
import type { ComponentProps, FC } from "react";

const ${variables.componentName}: FC<ComponentProps<"svg">> = (props) => (
  ${variables.jsx}
);

export default ${variables.componentName};
`;

async function svgToComponent(svg, componentName, outPath) {
  const { data } = optimize(svg, {
    multipass: true,
    plugins: [
      "preset-default",
      {
        name: "prefixIds",
        params: { prefix: toCamelCase(componentName), delim: "_" },
      },
    ],
  });

  const code = await transform(
    data,
    {
      plugins: [svgrJsx],
      typescript: true,
      jsxRuntime: "automatic",
      expandProps: "end",
      dimensions: false,
      template: svgrTemplate,
    },
    { componentName },
  );

  const config = (await prettier.resolveConfig(outPath)) ?? {};
  const formatted = await prettier.format(code, {
    ...config,
    filepath: outPath,
  });

  return formatted
    .replace(/^(import .*;)\n(?=\S)/m, "$1\n\n")
    .replace(/\n(export default .*;)/, "\n\n$1")
    .replace(
      /"#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})"/gi,
      (_, hex) => `"#${hex.toUpperCase()}"`,
    );
}

console.log(`|- Fetching icon list from ${REPO}...`);
const remote = await listRemoteIcons();

const generated = [];
const failed = [];

for (const kind of kinds) {
  const { remoteDir, localDir } = TARGETS[kind];
  const local = new Set(listLocalIcons(localDir).map(normalize));

  const missing = [...remote[kind]]
    .filter((name) => !local.has(normalize(ALIASES[name] ?? name)))
    .sort();

  console.log(
    `\n[${kind}] ${remote[kind].size} remote · ${local.size} local · ${missing.length} missing`,
  );
  for (const name of missing) {
    console.log(`  - ${name}.svg → ${toCamelCase(name)}.tsx`);
  }
  if (dryRun || missing.length === 0) continue;

  await Promise.all(
    missing.map(async (name) => {
      const componentName = toPascalCase(name);
      const fileName = toCamelCase(name);
      const outPath = join(localDir, `${fileName}.tsx`);
      if (existsSync(outPath)) {
        failed.push(`${kind}/${name} (${fileName}.tsx already exists)`);
        return;
      }
      try {
        const res = await fetchOk(`${RAW_BASE}/${remoteDir}/${name}.svg`);
        const component = await svgToComponent(
          await res.text(),
          componentName,
          outPath,
        );
        writeFileSync(outPath, component, "utf-8");
        generated.push({ kind, componentName, fileName });
      } catch (error) {
        failed.push(`${kind}/${name} (${error.message})`);
      }
    }),
  );
}

if (generated.length > 0) {
  console.log(`\n✓ Generated ${generated.length} components.`);
  console.log("\nAdd the exports you need to files.tsx / folders.tsx:");
  generated
    .sort((a, b) => a.componentName.localeCompare(b.componentName))
    .forEach(({ kind, componentName, fileName }) => {
      const path = kind === "folders" ? `folders/${fileName}` : fileName;
      console.log(
        `export { default as ${componentName} } from "./library/${path}";`,
      );
    });
}

if (failed.length > 0) {
  console.log(`\nX - ${failed.length} failed:`);
  for (const f of failed) console.log(`  - ${f}`);
  process.exitCode = 1;
}

console.log("\nDone.");
