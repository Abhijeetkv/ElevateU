import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const SearchBar = ({data}) => {
    const navigate = useNavigate();
    const [input, setInput] = useState(data ? data : '')
    const [focused, setFocused] = useState(false)

    const onSearchHandler = (e) => {
        e.preventDefault();
        navigate('/course-list/' + input)
    }

  return (
    <form onSubmit={onSearchHandler} 
      className={`w-full h-13 md:h-14 flex items-center 
                  bg-white rounded-xl border border-[#d6dce8] transition-all duration-300 
                  ${focused 
                    ? 'shadow-[0_12px_28px_rgba(0,26,93,0.10)] ring-2 ring-[#001a5d]/15' 
                    : 'shadow-[0_4px_14px_rgba(0,0,0,0.04)]'
                  }`}
    >
      <svg className="w-5 h-5 ml-4 sm:ml-5 text-[#31527c] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input 
        onChange={(e) => setInput(e.target.value)} 
        value={input}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        type="text" 
        placeholder='Search for courses...' 
        className='w-full h-full outline-none text-[#31527c] 
                   placeholder-[#31527c]/70 px-3 
                   text-sm sm:text-base bg-transparent' 
      />
      <button type='submit' className='mr-1.5 rounded-lg bg-[#001a5d] px-5 sm:px-7 py-2.5 text-xs sm:text-sm font-semibold text-white flex-shrink-0 hover:bg-[#082875] transition-colors'>
        <span>Search</span>
      </button>
    </form>
  )
}

export default SearchBar
