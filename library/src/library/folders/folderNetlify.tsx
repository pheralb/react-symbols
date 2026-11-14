import type { ComponentProps, FC } from "react";

const FolderNetlify: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <g clipPath="url(#folderNetlify_a)">
      <path
        fill="#64748B"
        d="M7.784 4a3 3 0 0 1 1.904.682l2.393 1.965a1 1 0 0 0 .635.228H19a3 3 0 0 1 3 3V10h-2v-.125a1 1 0 0 0-1-1h-6.284a3 3 0 0 1-1.904-.682L8.419 6.228A1 1 0 0 0 7.784 6H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h8v2H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"
      />
      <path
        fill="#2DD4BF"
        d="M15.767 19.357h-.106l-.533-.533v-.106l.817-.817h.568l.08.08v.568zm-.639-6.066v-.106l.533-.533h.106l.817.817v.568l-.07.071h-.57z"
      />
      <path
        fill="#0F766E"
        d="M19.843 17.625h-.781L19 17.563v-1.83c0-.328-.125-.577-.515-.585-.205-.01-.436 0-.675.008l-.036.036v2.362l-.062.062h-.782l-.062-.062v-3.108l.063-.062h1.758c.684 0 1.234.55 1.234 1.234v1.945z"
      />
      <path
        fill="#2DD4BF"
        d="M15.874 16.453h-3.118l-.062-.062v-.782l.062-.062h3.118l.062.062v.782zm8.126 0h-3.117l-.063-.062v-.782l.063-.062H24l.062.062v.782zm-6.075-3.046v-2.345l.071-.062h.782l.062.062v2.336l-.062.062h-.782zm0 7.531v-2.336l.062-.062h.782l.062.062v2.336L18.77 21h-.782z"
      />
    </g>
    <defs>
      <clipPath id="folderNetlify_a">
        <path fill="#FFF" d="M0 0h24v24H0z" />
      </clipPath>
    </defs>
  </svg>
);

export default FolderNetlify;
