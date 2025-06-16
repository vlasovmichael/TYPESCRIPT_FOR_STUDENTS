import { components, DropdownIndicatorProps } from 'react-select';
import { GroupBase } from 'react-select';

import SelectIcon from '@/components/icons/SelectIcon';

export const CustomDropdownIndicator = <
  Option,
  IsMulti extends boolean = false,
>(
  props: DropdownIndicatorProps<Option, IsMulti, GroupBase<Option>>,
) => {
  const { menuIsOpen } = props.selectProps;
  return (
    <components.DropdownIndicator {...props}>
      <SelectIcon
        style={{
          transform: menuIsOpen ? 'scaleY(-1)' : '',
          transition: 'transform 0.15s ease',
          stroke: 'var(--color-black)',
        }}
      />
    </components.DropdownIndicator>
  );
};

export default CustomDropdownIndicator;
