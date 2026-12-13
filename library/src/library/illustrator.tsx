import type { ComponentProps, FC } from "react";

const Illustrator: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      stroke="#FB923C"
      strokeWidth={2}
      d="M17.13 3A3.87 3.87 0 0 1 21 6.87v10.26A3.87 3.87 0 0 1 17.13 21H6.87A3.87 3.87 0 0 1 3 17.13V6.87A3.87 3.87 0 0 1 6.87 3z"
    />
    <path
      fill="#FB923C"
      d="M9.415 8.247h2.356l2.642 7.376h-2.158l-.363-1.123H9.13l-.363 1.123h-2.07zm1.905 4.502-.804-2.476-.803 2.476zm3.41-4.018c0-.528.407-.87 1.023-.87.605 0 .99.353.99.87 0 .529-.384.892-.99.892-.638 0-1.024-.352-1.024-.892m.054 1.145h1.927v5.747h-1.927z"
    />
  </svg>
);

export default Illustrator;
