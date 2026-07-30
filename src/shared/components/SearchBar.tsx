import { useEffect, useState, type KeyboardEvent } from "react";

interface Props {
    textoBoton: string;
    placeholder?: string;
    onQuery: (query: string) => void;
}

export const SearchBar = ({ textoBoton, placeholder = 'Buscar', onQuery }: Props) => {
    const [query, setQuery] = useState('');

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            onQuery(query);
        }, 700);
        // onQuery(query);

        return () => {
            clearTimeout(timeoutId);
        }

    }, [query, onQuery])

    const handleSearch = () => {
        onQuery(query)
        setQuery('');
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch}>{textoBoton}</button>
        </div>
    )
}
