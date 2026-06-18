import React from 'react'
import { UserButton, useUser } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'
import Logo from '../common/Logo.jsx'

const Navbar = () => {
    const { user } = useUser()

  return (
    <div className='sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8 py-3 border-b border-gray-100 bg-white/95 backdrop-blur transition-colors'>
      <Link to='/'><Logo size="sm" /></Link>
      <div className='flex items-center gap-3 sm:gap-4'>
        <p className="text-sm hidden sm:block">
          <span className="text-gray-400">Hi,</span>{' '}
          <span className="font-semibold text-gray-700">{user ? user.fullName : 'Developer'}</span>
        </p>
        {user ? (
          <div className="ring-2 ring-primary-200 rounded-full">
            <UserButton appearance={{ elements: { avatarBox: 'w-8 h-8' }}} />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="text-xs font-bold text-primary-600">?</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar
