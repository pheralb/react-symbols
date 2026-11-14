import type { ComponentProps, FC } from "react";

const FolderComponents: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="#64748B"
      d="M7.784 4a3 3 0 0 1 1.904.682l2.393 1.965a1 1 0 0 0 .635.228H19a3 3 0 0 1 3 3V10h-2v-.125a1 1 0 0 0-1-1h-6.284a3 3 0 0 1-1.904-.682L8.419 6.228A1 1 0 0 0 7.784 6H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h8v2H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"
    ></path>
    <path
      fill="#2563EB"
      d="M17.556 16.444a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1v-1.556a1 1 0 0 1 1-1zm4.444 0a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1h-1.556a1 1 0 0 1-1-1v-1.556a1 1 0 0 1 1-1zM17.556 12a1 1 0 0 1 1 1v1.556a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1V13a1 1 0 0 1 1-1zM22 12a1 1 0 0 1 1 1v1.556a1 1 0 0 1-1 1h-1.556a1 1 0 0 1-1-1V13a1 1 0 0 1 1-1z"
    ></path>
  </svg>
);

export default FolderComponents;