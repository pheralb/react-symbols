import type { ComponentProps, FC } from "react";

const FolderMoon: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="#64748B"
      fillRule="evenodd"
      d="M5 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h7v-2H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h2.784a1 1 0 0 1 .635.227l2.393 1.966a3 3 0 0 0 1.904.682H19a1 1 0 0 1 1 1V10h2v-.125a3 3 0 0 0-3-3h-6.284a1 1 0 0 1-.635-.227L9.688 4.682A3 3 0 0 0 7.784 4z"
      clipRule="evenodd"
    ></path>
    <g fill="#8B5CF6">
      <path d="M18.043 11.955a4.25 4.25 0 1 0 4.453 4.452 4.45 4.45 0 0 1-4.453-4.453"></path>
      <path d="M21.706 10.914a1.83 1.83 0 1 1 0 3.66 1.83 1.83 0 1 1 0-3.66"></path>
    </g>
  </svg>
);

export default FolderMoon;