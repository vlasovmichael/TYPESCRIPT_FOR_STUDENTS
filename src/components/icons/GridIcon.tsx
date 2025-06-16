import * as React from 'react';
const GridIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <rect width={6} height={6} x={3} y={3} rx={1} />
    <rect width={6} height={6} x={15} y={3} rx={1} />
    <rect width={6} height={6} x={3} y={15} rx={1} />
    <rect width={6} height={6} x={15} y={15} rx={1} />
  </svg>
);
export default GridIcon;
