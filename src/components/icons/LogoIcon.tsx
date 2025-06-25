import React, { useState, useRef, useEffect } from 'react';

const LogoIcon = () => {
  const [hoverWidth, setHoverWidth] = useState(0);
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);

  const defaultColor = '#101750';
  const hoverColor = '#fb2e86';

  const svgWidthPx = 100;
  const viewBoxWidth = 100;

  useEffect(() => {
    let animationFrameId: number;
    const duration = 200;
    const start = performance.now();
    const startWidth = animatedWidth;
    const targetWidth = hoverWidth * (viewBoxWidth / svgWidthPx);

    const animate = (time: number) => {
      const elapsed = time - start;
      if (elapsed < duration) {
        const progress = elapsed / duration;
        const newWidth = startWidth + (targetWidth - startWidth) * progress;
        setAnimatedWidth(newWidth);
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setAnimatedWidth(targetWidth);
      }
    };
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hoverWidth, animatedWidth]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    let width = e.clientX - rect.left;
    width = Math.max(0, Math.min(width, rect.width));
    setHoverWidth(width);
  };

  const handleMouseLeave = () => {
    setHoverWidth(0);
  };

  const pathD =
    'M22.601 1.853V27.58h-5.294V17.129H5.294V27.58H0V1.854h5.294v10.382h12.013V1.853h5.294ZM36.534 28c-1.947 0-3.602-.35-4.965-1.049-1.34-.699-2.362-1.666-3.067-2.901-.706-1.235-1.06-2.657-1.06-4.265 0-1.538.414-2.924 1.242-4.16.828-1.235 1.935-2.213 3.323-2.936 1.387-.746 2.933-1.119 4.637-1.119 2.288 0 4.162.641 5.623 1.923 1.485 1.259 2.446 3.088 2.884 5.488l-12.414 3.776-1.132-2.657 8.982-2.902-1.059.455a3.455 3.455 0 0 0-1.059-1.573c-.486-.466-1.229-.7-2.227-.7-.754 0-1.424.176-2.008.525-.56.326-.998.804-1.315 1.433-.292.606-.438 1.329-.438 2.168 0 .955.183 1.76.548 2.412.365.629.864 1.107 1.497 1.433.633.326 1.339.49 2.118.49a4.65 4.65 0 0 0 1.606-.28 8.665 8.665 0 0 0 1.57-.735l2.264 3.636c-.852.466-1.777.839-2.775 1.119-.973.28-1.898.419-2.775.419ZM48.866 27.58V0h5.112v27.58h-5.112ZM58.03 17.2 65.26 27.58h-5.952l-4.637-7.585 3.36-2.797Zm-5.587 6.152-.511-4.65 9.64-6.78 3.103 2.62-12.232 8.81ZM70.295 5.593h5.112v6.642h3.87v3.81h-3.87V27.58h-5.112V16.046h-2.483v-3.81h2.483V5.593ZM81.926 19.75c0-1.561.378-2.96 1.132-4.194.78-1.236 1.862-2.203 3.25-2.902 1.387-.722 2.982-1.084 4.783-1.084 1.826 0 3.408.362 4.747 1.084 1.338.7 2.36 1.666 3.067 2.902.73 1.235 1.095 2.633 1.095 4.194 0 1.562-.365 2.972-1.095 4.23-.706 1.235-1.729 2.214-3.067 2.936-1.34.723-2.946 1.084-4.82 1.084-1.753 0-3.323-.326-4.71-.979-1.363-.652-2.434-1.596-3.213-2.831-.78-1.235-1.169-2.715-1.169-4.44Zm5.148.035c0 .793.17 1.515.512 2.168.34.629.803 1.13 1.387 1.503.584.372 1.242.559 1.972.559.803 0 1.497-.187 2.081-.56a3.745 3.745 0 0 0 1.351-1.502c.317-.653.475-1.375.475-2.168 0-.815-.159-1.538-.475-2.167a3.744 3.744 0 0 0-1.35-1.503c-.585-.373-1.279-.56-2.082-.56-.73 0-1.388.187-1.972.56a4.02 4.02 0 0 0-1.387 1.503c-.341.63-.511 1.352-.511 2.167Z';

  return (
    <svg
      ref={svgRef}
      width={svgWidthPx}
      height={28}
      viewBox={`0 0 ${viewBoxWidth} 28`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ cursor: 'pointer' }}
    >
      <path d={pathD} fill={defaultColor} />
      <mask id="hoverMask">
        <rect x="0" y="0" width={animatedWidth} height="28" fill="white" />
      </mask>
      <path d={pathD} fill={hoverColor} mask="url(#hoverMask)" />
    </svg>
  );
};

export default LogoIcon;
