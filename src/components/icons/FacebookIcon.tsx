import * as React from 'react';
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      d="M13.333 13.1h1.905L16 10.167h-2.667V8.7c0-.755 0-1.467 1.524-1.467H16V4.77a22.29 22.29 0 0 0-2.177-.102c-2.068 0-3.537 1.215-3.537 3.446v2.054H8V13.1h2.286v6.233h3.047V13.1Z"
    />
  </svg>
);
export default FacebookIcon;
