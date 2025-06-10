import * as React from 'react';
const ZoomIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={12}
    fill="none"
    {...props}
  >
    <path d="M7.75 4.833H6v-1.75a.583.583 0 0 0-1.167 0v1.75h-1.75a.583.583 0 1 0 0 1.167h1.75v1.75A.583.583 0 1 0 6 7.75V6h1.75a.583.583 0 1 0 0-1.167Zm3.914 6.003L9.5 8.689a5.25 5.25 0 1 0-.811.811l2.147 2.147a.582.582 0 0 0 .828 0 .583.583 0 0 0 0-.811ZM5.416 9.5a4.083 4.083 0 1 1 0-8.167 4.083 4.083 0 0 1 0 8.167Z" />
  </svg>
);
export default ZoomIcon;
