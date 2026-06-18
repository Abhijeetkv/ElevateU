import React from 'react'

const Logo = ({ className = '', size = 'md' }) => {
  const sizes = {
    sm: { text: 'text-xl' },
    md: { text: 'text-2xl' },
    lg: { text: 'text-3xl' },
  }

  const s = sizes[size] || sizes.md

  return (
    <div className={`flex items-center ${className}`}>
      <span className={`${s.text} font-black text-[#061b63] tracking-normal leading-none`}>
        Elevate<span className="text-[#ff3b30]">U</span>
      </span>
    </div>
  )
}

export default Logo
