import fs from "fs";
import path from "path";

import { execSync } from "child_process";
import { pascalToTitle } from "../utils";

const ROOT = path.join(import.meta.dirname, "..", "..", "..");
const WEBSITE_DIR = path.join(ROOT, "website");
const LIBRARY_SRC = path.join(ROOT, "library", "src");
const ICONS_DIR = path.join(WEBSITE_DIR, ".registry");
const SOURCES_DIR = path.join(WEBSITE_DIR, "public", "r", "sources");
const LIBRARY_PACKAGE = "@react-symbols/icons";
const ENTRIES = ["files", "folders", "fluent"] as const;

type Entry = (typeof ENTRIES)[number];

interface RegistryItem {
  name: string;
  type: "registry:ui";
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  files: { path: string; type: "registry:ui" }[];
}

interface Icon {
  componentName: string;
  itemName: string;
  entry: Entry;
  sourcePath: string;
}

const toItemName = (componentName: string) =>
  componentName.charAt(0).toLowerCase() + componentName.slice(1);

function getLibraryIcons(entry: Entry): Icon[] {
  const content = fs.readFileSync(
    path.join(LIBRARY_SRC, `${entry}.tsx`),
    "utf-8",
  );
  const exports = content.matchAll(
    /export\s*\{\s*default\s+as\s+(\w+)\s*\}\s*from\s*"\.\/(.+?)";/g,
  );

  return [...exports].map(([, componentName, importPath]) => ({
    componentName,
    itemName: toItemName(componentName),
    entry,
    sourcePath: path.join(LIBRARY_SRC, `${importPath}.tsx`),
  }));
}

const iconWrapper = ({ componentName, entry }: Icon) =>
  `import { ${componentName} } from "${LIBRARY_PACKAGE}/${entry}";

export { ${componentName} };
export default ${componentName};
`;

function generateRegistry(): void {
  const icons = ENTRIES.flatMap(getLibraryIcons).sort((a, b) =>
    a.itemName.localeCompare(b.itemName),
  );

  fs.rmSync(ICONS_DIR, { recursive: true, force: true });
  fs.mkdirSync(ICONS_DIR, { recursive: true });

  const items: RegistryItem[] = icons.map((icon) => {
    const fileName = `${icon.itemName}.tsx`;
    fs.writeFileSync(path.join(ICONS_DIR, fileName), iconWrapper(icon));

    const title = pascalToTitle(icon.componentName);
    return {
      name: icon.itemName,
      type: "registry:ui",
      title,
      description: `${title} icon component.`,
      dependencies: [LIBRARY_PACKAGE],
      registryDependencies: [],
      files: [{ path: `.registry/${fileName}`, type: "registry:ui" }],
    };
  });

  const registry = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "react-symbols",
    homepage: "https://react-symbols.pheralb.dev",
    items,
  };

  fs.writeFileSync(
    path.join(WEBSITE_DIR, "registry.json"),
    JSON.stringify(registry, null, 2),
  );

  const count = (entry: Entry) => icons.filter((i) => i.entry === entry).length;
  console.log(`|- ✅ registry.json generated successfully`);
  console.log(
    `📦 Total components: ${icons.length} / Files: ${count("files")} / Folders: ${count("folders")} / Fluent: ${count("fluent")}`,
  );

  console.log(`\n|- 🔨 Running shadcn build...`);
  execSync("shadcn build", { stdio: "inherit", cwd: WEBSITE_DIR });

  fs.mkdirSync(SOURCES_DIR, { recursive: true });
  for (const icon of icons) {
    fs.copyFileSync(
      icon.sourcePath,
      path.join(SOURCES_DIR, `${icon.itemName}.tsx`),
    );
  }

  console.log(`\n|- ✅ Registry /public/r generated successfully`);
}

generateRegistry();
