import type { ComponentProps, FC } from "react";

const FolderGlobe: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="#64748B"
      d="M7.784 4a3 3 0 0 1 1.904.682l2.393 1.965a1 1 0 0 0 .635.228H19a3 3 0 0 1 3 3V10h-2v-.125a1 1 0 0 0-1-1h-6.284a3 3 0 0 1-1.904-.682L8.419 6.228A1 1 0 0 0 7.784 6H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h8v2H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"
    />
    <path
      stroke="#60A5FA"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={0.889}
      d="M19 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8"
    />
    <path
      stroke="#60A5FA"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={0.8}
      d="M17.4 16a5.8 5.8 0 0 1 1.6-4 5.8 5.8 0 0 1 0 8 5.8 5.8 0 0 1-1.6-4M15 16h8"
    />
  </svg>
);

export default FolderGlobe;
