export const getPriceRanges = (min: number, max: number, parts: number) => {
  const rangeSize = Math.floor((max - min) / parts);
  const ranges = [];

  for (let i = 0; i < parts; i++) {
    const from = min + i * rangeSize;
    const to = from + rangeSize;

    ranges.push({
      label: `${from} - ${to}`,
      value: [from, to],
    });
  }

  ranges.push({
    label: `${max}+`,
    value: [max, null],
  });

  return ranges;
};

export default getPriceRanges;
