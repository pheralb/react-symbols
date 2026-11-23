import type { ComponentProps, FC } from "react";

const JavaClass: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      stroke="#EA580C"
      strokeWidth="2"
      d="M4.79 3.75c-.926 0-1.675.781-1.675 1.746v4.554c0 3.977 3.09 7.2 6.9 7.2 3.46 0 6.326-2.657 6.825-6.122.033-4.128.033-2.128.033-6.029-.172-.773-.837-1.35-1.631-1.35z"
    ></path>
    <path
      stroke="#EA580C"
      strokeLinecap="round"
      strokeWidth="2"
      d="M3.635 20.251h15.25"
    ></path>
    <mask
      id="mask0_44354_233"
      width="4"
      height="7"
      x="20"
      y="4"
      maskUnits="userSpaceOnUse"
      style={{ maskType: "alpha" }}
    >
      <path fill="#D9D9D9" stroke="#F87171" d="M20.75 4.5h2v6h-2z"></path>
    </mask>
    <g mask="url(#mask0_44354_233)">
      <circle
        cx="20.296"
        cy="8"
        r="2"
        stroke="#EA580C"
        strokeWidth="2"
      ></circle>
    </g>
  </svg>
);

export default JavaClass;
