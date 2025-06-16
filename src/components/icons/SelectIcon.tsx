import * as React from 'react';
const SelectIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={7}
    fill="none"
    {...props}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="m1 1 5 5 5-5" />
  </svg>
);
export default SelectIcon;
