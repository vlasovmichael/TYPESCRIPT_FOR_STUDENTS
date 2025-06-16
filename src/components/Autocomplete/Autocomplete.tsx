import React, {
  useState,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import styles from './Autocomplete.module.scss';

export interface AutocompleteHandle {
  getInput: () => string;
  clear: () => void;
}

interface AutocompleteProps {
  data: string[];
  onSelect: (item: string) => void;
  onInputChange?: (val: string) => void;
  placeholder?: string;
  className: string;
}

const DEBOUNCE_DELAY = 1000;

export const Autocomplete = forwardRef<AutocompleteHandle, AutocompleteProps>(
  ({ data, onSelect, onInputChange, className, placeholder }, ref) => {
    const [input, setInput] = useState('');
    const [filtered, setFiltered] = useState<string[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const debouncedInput = useDebounce(input, DEBOUNCE_DELAY);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setInput(val);
      onInputChange?.(val);
    };

    useEffect(() => {
      if (debouncedInput.length > 0) {
        const filteredItems = data.filter((item) =>
          item.toLowerCase().includes(debouncedInput.toLowerCase()),
        );
        setFiltered(filteredItems);
        setIsOpen(filteredItems.length > 0);
      } else {
        setFiltered([]);
        setIsOpen(false);
      }
    }, [debouncedInput, data]);

    const handleSelect = (item: string) => {
      setInput(item);
      setIsOpen(false);
      onSelect(item);
    };

    useImperativeHandle(ref, () => ({
      getInput: () => input,
      clear: () => setInput(''),
    }));

    return (
      <div className={styles.Autocomplete}>
        <input
          type="text"
          value={input}
          onChange={handleChange}
          className={className}
          placeholder={placeholder}
        />
        {isOpen && filtered.length > 0 && (
          <ul className={styles.Autocomplete__list}>
            {filtered.map((item, idx) => (
              <li
                key={idx}
                onMouseDown={() => handleSelect(item)}
                className={styles.Autocomplete__item}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  },
);

Autocomplete.displayName = 'Autocomplete';
export default Autocomplete;
