import { useContext, createContext, useState } from "react";

const SearchContext = createContext();

export function SearchProvider({ children }) {
    const [query, setQuery] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    function handleSearch(e) {
        e.preventDefault();
        setSearchTerm(query)
        setQuery("");
    }
    return <>
        <SearchContext.Provider value={{ query, setQuery, searchTerm, handleSearch }}>
            {children}
        </SearchContext.Provider>
    </>
}
export function useSearch() {
    return useContext(SearchContext)
}