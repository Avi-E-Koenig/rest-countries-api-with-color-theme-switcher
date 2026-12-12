import { useId, useState, type KeyboardEvent } from 'react';
import { regions } from '../../countries';
import ChevronIcon from '../icons/ChevronIcon';
import './RegionFilter.css';

interface RegionFilterProps {
  /** A region from the data, or '' for all of them. */
  value: string;
  onChange: (region: string) => void;
}

const allRegions = { value: '', label: 'All regions' };

/**
 * The ARIA "select-only combobox": focus stays on the combobox, and
 * aria-activedescendant points at the highlighted option.
 * https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/
 */
export default function RegionFilter({ value, onChange }: RegionFilterProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // "All regions" only makes sense once a region is chosen.
  const options = value ? [allRegions, ...regions] : regions;
  const selectedIndex = options.findIndex((option) => option.value === value);

  function openAt(index: number) {
    setActiveIndex(index);
    setOpen(true);
  }

  function select(index: number) {
    onChange(options[index].value);
    setOpen(false);
  }

  function activateByLetter(letter: string) {
    const start = open ? activeIndex + 1 : 0;
    // Look from the next option on, then wrap around to the top.
    const order = options.map((_option, offset) => (start + offset) % options.length);
    const match = order.find((index) => options[index].label.toLowerCase().startsWith(letter));
    if (match !== undefined) openAt(match);
  }

  function handleKeyDown(event: KeyboardEvent) {
    const { key } = event;
    const last = options.length - 1;

    if (key === 'Tab') return; // leaving closes the list through onBlur
    if (key === 'Escape') setOpen(false);
    else if (key === 'Home') openAt(0);
    else if (key === 'End') openAt(last);
    else if (key === 'Enter' || key === ' ') {
      if (open) select(activeIndex);
      else openAt(Math.max(selectedIndex, 0));
    } else if (key === 'ArrowDown' || key === 'ArrowUp') {
      const step = key === 'ArrowDown' ? 1 : -1;
      openAt(open ? Math.min(Math.max(activeIndex + step, 0), last) : Math.max(selectedIndex, 0));
    } else if (/^[a-z]$/i.test(key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
      activateByLetter(key.toLowerCase());
    } else return;

    event.preventDefault(); // no page scroll for the keys handled above
  }

  return (
    <div className="region-filter">
      <div
        className="region-filter__control"
        role="combobox"
        tabIndex={0}
        aria-label="Filter by region"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${activeIndex}` : undefined}
        onClick={() => (open ? setOpen(false) : openAt(Math.max(selectedIndex, 0)))}
        onKeyDown={handleKeyDown}
        onBlur={() => setOpen(false)}
      >
        {value ? options[selectedIndex].label : 'Filter by Region'}
        <ChevronIcon />
      </div>
      <ul
        className="region-filter__list"
        id={`${id}-list`}
        role="listbox"
        aria-label="Regions"
        hidden={!open}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            className={`region-filter__option${index === activeIndex ? ' region-filter__option--active' : ''}`}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === selectedIndex}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseDown={(event) => event.preventDefault()} // keep focus on the combobox
            onClick={() => select(index)}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
