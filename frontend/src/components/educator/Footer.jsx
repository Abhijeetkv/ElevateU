import React from 'react'
import Logo from '../common/Logo.jsx'

const Footer = () => {
  return (
    <footer className='flex items-center justify-between px-4 sm:px-8 py-3 border-t border-gray-100 bg-white transition-colors'>
      <Logo size="sm" />
      <p className='text-xs text-gray-400'>
        © {new Date().getFullYear()} ElevateU. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
