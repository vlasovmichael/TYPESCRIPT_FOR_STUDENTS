// getPriceRanges.ts
export interface PriceOption {
  label: string;
  value: [number, number];
}

export default function getPriceRanges(
  min: number,
  max: number,
  parts: number,
): PriceOption[] {
  let floorMin = Math.floor(min);
  let floorMax = Math.floor(max);
  if (floorMax < floorMin) {
    [floorMin, floorMax] = [floorMax, floorMin];
  }

  const diff = floorMax - floorMin;
  let step = parts > 0 ? Math.floor(diff / parts) : 0;
  if (step < 1) {
    step = 1;
  }

  const ranges: PriceOption[] = [];
  let start = floorMin;

  for (let i = 0; i < parts; i++) {
    const end = start + step;
    const clampedEnd = end > floorMax ? floorMax : end;
    ranges.push({
      label: `${start} - ${clampedEnd}`,
      value: [start, clampedEnd],
    });
    start = clampedEnd;
    if (start >= floorMax) {
      break;
    }
  }

  ranges.push({
    label: `${floorMax}+`,
    value: [floorMax, Infinity],
  });

  return ranges;
}
