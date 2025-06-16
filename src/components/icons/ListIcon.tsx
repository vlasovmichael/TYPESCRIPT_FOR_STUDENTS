import * as React from 'react';
const ListIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <rect width={18} height={6} x={3} y={3} rx={1} />
    <rect width={18} height={6} x={3} y={15} rx={1} />
  </svg>
);
export default ListIcon;
