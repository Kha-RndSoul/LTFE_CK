import React, { useEffect, useId, useRef, useState } from 'react';
import '../assets/styles/SearchForm.css';

type Props = { onSearch: (keyword: string) => void; initialKeyword?: string };

function SearchForm({ onSearch, initialKeyword = '' }: Props) {
    const [keyword, setKeyword] = useState(initialKeyword);
    const [error, setError] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const inputId = useId();
    useEffect(() => {
        setKeyword(initialKeyword);
        setError('');
    }, [initialKeyword]);
    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const value = keyword.trim();
        if (!value) {
            setError('Vui lòng nhập từ khóa.');
            inputRef.current?.focus();
            return;
        }
        setError('');
        setKeyword(value);
        onSearch(value);
    }
    return (
        <form className="football-search-form" role="search" onSubmit={handleSubmit}>
            <label htmlFor={inputId}>Từ khóa tìm kiếm</label>
            <div className="football-search-form__row">
                <input ref={inputRef} id={inputId} name="q" type="search" placeholder="Tìm tin bóng đá..."
                       value={keyword} maxLength={120} aria-invalid={!!error}
                       aria-describedby={error ? `${inputId}-error` : undefined}
                       onChange={(event) => {
                           setKeyword(event.target.value);
                           setError('');
                       }} />
                <button type="submit">Tìm kiếm</button>
            </div>
            {error && <p id={`${inputId}-error`} className="football-search-form__error" role="alert">{error}</p>}
        </form>
    );
}

export default SearchForm;
