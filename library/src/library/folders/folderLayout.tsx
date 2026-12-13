import type { ComponentProps, FC } from "react";

const FolderLayout: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="#64748B"
      fillRule="evenodd"
      d="M5 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h8v-2H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h2.784a1 1 0 0 1 .635.227l2.393 1.966a3 3 0 0 0 1.904.682H19a1 1 0 0 1 1 1V10h2v-.125a3 3 0 0 0-3-3h-6.284a1 1 0 0 1-.635-.227L9.688 4.682A3 3 0 0 0 7.784 4z"
      clipRule="evenodd"
    ></path>
    <path
      fill="#0EA5E9"
      d="M17.566 12c.71 0 1.284.575 1.284 1.283v6.133c0 .709-.575 1.283-1.284 1.283h-2.283A1.284 1.284 0 0 1 14 19.416v-6.133c0-.708.575-1.283 1.283-1.283zM23 16.85a1 1 0 0 1 1 1v1.85a1 1 0 0 1-1 1h-1.85a1 1 0 0 1-1-1v-1.85a1 1 0 0 1 1-1zM23 12a1 1 0 0 1 1 1v1.85a1 1 0 0 1-1 1h-1.85a1 1 0 0 1-1-1V13a1 1 0 0 1 1-1z"
    ></path>
  </svg>
);

export default FolderLayout;
