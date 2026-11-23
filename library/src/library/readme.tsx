import type { ComponentProps, FC } from "react";

const Readme: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      stroke="#60A5FA"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M7.5 17.485c-1.729 0-3.306.951-4.5 2.515V5.515C4.194 3.95 5.771 3 7.5 3s3.306.95 4.5 2.515V20c-1.194-1.564-2.771-2.515-4.5-2.515ZM16.5 17.485c-1.729 0-3.306.951-4.5 2.515V5.515C13.194 3.95 14.771 3 16.5 3s3.306.95 4.5 2.515V20c-1.194-1.564-2.771-2.515-4.5-2.515Z"
    ></path>
  </svg>
);

export default Readme;
