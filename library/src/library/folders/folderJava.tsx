import type { ComponentProps, FC } from "react";

const FolderJava: FC<ComponentProps<"svg">> = (props) => (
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
      stroke="#F87171"
      strokeWidth="0.917"
      d="M15.195 11.718c-.424 0-.768.359-.768.801v2.087c0 1.823 1.417 3.3 3.163 3.3 1.586 0 2.9-1.217 3.128-2.806.015-1.892.015-.975.015-2.763a.775.775 0 0 0-.747-.619z"
    ></path>
    <path
      stroke="#F87171"
      strokeLinecap="round"
      strokeWidth="0.917"
      d="M14.666 19.282h6.99"
    ></path>
    <mask
      id="mask0_44357_333"
      width="2"
      height="5"
      x="22"
      y="11"
      maskUnits="userSpaceOnUse"
      style={{ maskType: "alpha" }}
    >
      <path
        fill="#D9D9D9"
        stroke="#F87171"
        strokeWidth="0.458"
        d="M22.51 12.063h.917v2.75h-.917z"
      ></path>
    </mask>
    <g mask="url(#mask0_44357_333)">
      <circle
        cx="22.302"
        cy="13.667"
        r="0.917"
        stroke="#F87171"
        strokeWidth="0.917"
      ></circle>
    </g>
  </svg>
);

export default FolderJava;