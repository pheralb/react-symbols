import type { ComponentProps, FC } from "react";

const Moon: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <g fill="#8B5CF6">
      <path d="M10.972 5.863a7.225 7.225 0 1 0 7.57 7.57 7.565 7.565 0 0 1-7.57-7.57"></path>
      <path d="M17.2 4.094a3.111 3.111 0 1 1 0 6.222 3.111 3.111 0 1 1 0-6.222"></path>
    </g>
  </svg>
);

export default Moon;
