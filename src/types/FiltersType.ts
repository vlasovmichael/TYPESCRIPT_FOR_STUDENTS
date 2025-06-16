type MultiSelectFilter = {
  type: 'multi-select';
  label: string;
  values: string[];
};

type SingleSelectFilter = {
  type: 'single-select';
  label: string;
  values: number[];
};

type RangeFilter = {
  type: 'range';
  label: string;
  values: {
    min: number;
    max: number;
  };
};

export type FiltersType = {
  brand: MultiSelectFilter;
  category: MultiSelectFilter;
  price: RangeFilter;
  discountPercentage: SingleSelectFilter;
  rating: SingleSelectFilter;
};
