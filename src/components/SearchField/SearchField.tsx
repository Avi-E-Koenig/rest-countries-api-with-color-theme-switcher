import { useEffect, useState } from 'react';
import SearchIcon from '../icons/SearchIcon';
import './SearchField.css';

interface SearchFieldProps {
  /** The applied search, from the URL. */
  value: string;
  onSearch: (query: string) => void;
}

/** Wait for a pause in typing: Safari blocks pages that change the URL on every keystroke. */
const typingPause = 200;

export default function SearchField({ value, onSearch }: SearchFieldProps) {
  const [draft, setDraft] = useState(value);
  // The last search this field and the URL agreed on, or that this field sent.
  const [sent, setSent] = useState(value);
  const [previousValue, setPreviousValue] = useState(value);

  // The URL changed. If this field didn't ask for it (Back, the site title), show the new search.
  if (value !== previousValue) {
    setPreviousValue(value);
    if (value !== sent) {
      setSent(value);
      setDraft(value);
    }
  }

  useEffect(() => {
    if (draft === sent) return;
    const timer = setTimeout(() => {
      setSent(draft);
      onSearch(draft);
    }, typingPause);
    return () => clearTimeout(timer);
  }, [draft, sent, onSearch]);

  return (
    <label className="search-field">
      <SearchIcon />
      <span className="visually-hidden">Search for a country</span>
      <input
        className="search-field__input"
        type="search"
        placeholder="Search for a country…"
        autoComplete="off"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
    </label>
  );
}
