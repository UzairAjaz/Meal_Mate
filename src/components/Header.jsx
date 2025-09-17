import React from 'react'
import logo from "../assets/logo-meal-mate.png"
import { useSearch } from './SearchContext'
export default function Header() {
  const {query, setQuery , handleSearch } = useSearch();

  return <>
    <nav className='w-full flex items-center px-40 bg-white shadow-md sticky top-0 z-50'>
      <div>
        <img className='w-62 h-36 object-cover' src={logo} alt="Logo" />
      </div>
      <div className='relative w-full'>
        <form onSubmit={handleSearch}>
          <input
            className='p-3 w-full rounded-2xl border-2'
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)} 
            placeholder='eg-Rice' />
          <button
            type="submit"
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-amber-500 text-amber-100 px-4 py-3 rounded-r-2xl hover:bg-amber-600"
          >
            Search
          </button>
        </form>
      </div>
    </nav>
  </>
}

