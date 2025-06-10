import * as React from 'react';
const Checkicon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={14}
    fill="none"
    {...props}
  >
    <path
      stroke="#101750"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m1 8.25 5.25 5.25L19 .75"
    />
  </svg>
);
export default Checkicon;
