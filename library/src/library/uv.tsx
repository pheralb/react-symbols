import type { ComponentProps, FC } from "react";

const Uv: FC<ComponentProps<"svg">> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="#A855F7"
      d="m5.081 5.134.03 6.974.023 5.579c.003.77.63 1.392 1.4 1.389l5.58-.024 3.486-.014.355-.002a1.406 1.406 0 0 0 1.389-1.408h.638v1.395h1.105l-.059-13.947-6.415.027.027 5.558v3.48h-1.143l.027-3.475-.027-5.559z"
    />
  </svg>
);

export default Uv;
