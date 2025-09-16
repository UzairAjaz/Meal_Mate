import React from 'react'
import logo from "../assets/logo-meal-mate.png"
export default function Header({ query, setQuery, handleSearch }) {
  return <>
    <nav className='flex items-center '>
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
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-amber-500 text-white px-4 py-3 rounded-r-2xl hover:bg-amber-600"
          >
            Search
          </button>
        </form>
      </div>
    </nav>
  </>
}

