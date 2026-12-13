import type { ComponentProps, FC } from "react";

const Globe: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      stroke="#60A5FA"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18"
    />
    <path
      stroke="#60A5FA"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M8.4 12A13.05 13.05 0 0 1 12 3a13.05 13.05 0 0 1 0 18 13.05 13.05 0 0 1-3.6-9M3 12h18"
    />
  </svg>
);

export default Globe;
