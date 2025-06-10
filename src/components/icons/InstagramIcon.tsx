import * as React from 'react';
const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <circle cx={12} cy={12} r={12} fill="#101750" />
    <path
      fill="#fff"
      d="M15.056 5.889a3.065 3.065 0 0 1 3.056 3.056v6.11a3.065 3.065 0 0 1-3.056 3.056H8.945a3.065 3.065 0 0 1-3.056-3.055V8.945a3.065 3.065 0 0 1 3.056-3.056h6.11Zm0-1.222H8.945a4.29 4.29 0 0 0-4.278 4.278v6.11a4.29 4.29 0 0 0 4.278 4.278h6.11a4.29 4.29 0 0 0 4.279-4.277V8.945a4.29 4.29 0 0 0-4.278-4.278Z"
    />
    <path
      fill="#fff"
      d="M15.972 8.945a.917.917 0 1 1 0-1.834.917.917 0 0 1 0 1.834ZM12 9.555a2.445 2.445 0 1 1 0 4.89 2.445 2.445 0 0 1 0-4.89Zm0-1.221a3.667 3.667 0 1 0 0 7.333 3.667 3.667 0 0 0 0-7.333Z"
    />
  </svg>
);
export default InstagramIcon;
