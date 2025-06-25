import { useEffect, useRef, useState } from 'react';

export function useHasLayout() {
  const ref = useRef<HTMLDivElement>(null);
  const [hasLayout, setHasLayout] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setHasLayout(true);
        }
      }
    });

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return { ref, hasLayout };
}
