import type { ComponentProps, FC } from "react";

const FolderKadence: FC<ComponentProps<"svg">> = (props) => (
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
      stroke="#14B8A6"
      strokeLinecap="round"
      strokeWidth="2.4"
      d="M16 12.2v8.2"
    ></path>
    <path
      stroke="#14B8A6"
      strokeLinecap="round"
      strokeWidth="1.2"
      d="M19 12.2v8.2"
    ></path>
    <circle cx="21.6" cy="14.9" r="0.95" fill="#14B8A6"></circle>
    <circle cx="21.6" cy="17.7" r="0.95" fill="#14B8A6"></circle>
  </svg>
);

export default FolderKadence;