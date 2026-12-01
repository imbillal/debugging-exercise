import { useState } from 'react';
import { debounce } from '../utils';

export default function SearchBar({ value, onSearch }) {
    const [text, setText] = useState(value);

    // Wait until the user stops typing before searching.
    const debouncedSearch = debounce(onSearch, 400);

    const handleChange = (event) => {
        setText(event.target.value);
        debouncedSearch(event.target.value);
    };

    return (
        <input
            className="search"
            type="text"
            placeholder="Search by name or role..."
            value={value}
            onChange={handleChange}
        />
    );
}
