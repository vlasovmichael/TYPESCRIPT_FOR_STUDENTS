export interface PriceOption {
  label: string;
  value: [number, number];
}

export default function getPriceRanges(
  min: number,
  max: number,
  parts: number,
): PriceOption[] {
  const rangeSize = Math.floor((max - min) / parts);
  const ranges: PriceOption[] = [];

  for (let i = 0; i < parts; i++) {
    const from = min + i * rangeSize;
    const to = from + rangeSize;

    if (to > max) break;

    ranges.push({
      label: `${from} - ${to}`,
      value: [from, to],
    });
  }

  ranges.push({
    label: `${max}+`,
    value: [max, Infinity],
  });

  return ranges;
}
