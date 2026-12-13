import type { ComponentProps, FC } from "react";

const Taskfile: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path fill="#29BEB0" d="M12.003 12.165V21l-7.56-4.582V7.582z" />
    <path fill="#69D2C8" d="M12.003 12.165V21l7.56-4.582V7.582z" />
    <path fill="#94DFD8" d="m12.003 12.165-7.56-4.583L12.003 3l7.56 4.582z" />
  </svg>
);

export default Taskfile;
