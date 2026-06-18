import React from 'react'
import {Link} from 'react-router-dom'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'
import { AppContext } from '../../context/AppContext.jsx'
import { useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import Logo from '../common/Logo.jsx'

const Navbar = () => {

    const {navigate, isEducator, backendUrl, setIsEducator, getToken} = useContext(AppContext)
    const {openSignIn, openSignUp} = useClerk();
    const {user} = useUser();
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const becomeEducator = async () => {
        try {
            if(isEducator){ navigate('/educator'); return }
            const token = await getToken();
            const {data} = await axios.get(backendUrl + '/api/educator/update-role', {headers: {Authorization: `Bearer ${token}`}})
            if(data.success){ setIsEducator(true); toast.success(data.message) }
            else { toast.error(data.message) }
        } catch (error) { toast.error(error.message) }
    }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'glass shadow-sm py-2.5' : 'bg-white py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
        <div onClick={() => navigate('/')} className="cursor-pointer">
          <Logo size="md" />
        </div>

        <div className="hidden md:flex items-center gap-8 text-base font-medium text-[#001a5d]">
          <Link to="/" className="hover:text-[#ff3b30] transition-colors">Home</Link>
          <Link to="/course-list" className="hover:text-[#ff3b30] transition-colors">Courses</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          { user && (
            <>
              <button 
                onClick={becomeEducator}
                className="px-4 py-2 text-sm font-semibold text-[#001a5d] rounded-lg hover:bg-[#eef3ff] transition-all duration-300"
              >
                {isEducator ? 'Educator Dashboard' : 'Become Educator'}
              </button>
              <Link  
                to='/my-enrollments'
                className="px-4 py-2 text-sm font-semibold text-[#001a5d] rounded-lg hover:bg-[#eef3ff] transition-all duration-300"
              >
                My Enrollments
              </Link>
            </>
          )}
          { user ? (
            <div className="ml-1 ring-2 ring-[#d6dce8] rounded-full">
              <UserButton appearance={{ elements: { avatarBox: 'w-8 h-8' }}} />
            </div>
          ) : (
            <>
              <button onClick={() => openSignUp()} className="h-10 px-6 rounded-lg border border-[#b9c4d8] text-[#001a5d] text-sm font-semibold hover:bg-[#f6f8fc] transition-all duration-300">
                Sign up
              </button>
              <button onClick={() => openSignIn()} className="h-10 px-6 rounded-lg bg-[#001a5d] text-white text-sm font-semibold hover:bg-[#082875] transition-all duration-300">
                Log in
              </button>
            </>
          )}
        </div>

        <div className='md:hidden flex items-center gap-2'>
            { user && 
              <div className='flex items-center gap-0.5 text-xs'>
                <button 
                  onClick={becomeEducator}
                  className="px-2 py-1.5 text-gray-600 rounded-lg hover:bg-[#eef3ff] font-medium transition-all"
                >
                  {isEducator ? 'Dashboard' : 'Teach'}
                </button>
                <Link to='/my-enrollments' className="px-2 py-1.5 text-gray-600 rounded-lg hover:bg-[#eef3ff] font-medium transition-all">
                  Enrolled
                </Link>
              </div>
            }
            { user ? (
              <div className="ring-2 ring-[#d6dce8] rounded-full">
                <UserButton appearance={{ elements: { avatarBox: 'w-7 h-7' }}} />
              </div>
            ) : (
              <button onClick={() => openSignIn()} className="px-4 py-2 rounded-lg bg-[#001a5d] text-white text-xs font-semibold">
                <span>Log in</span>
              </button>
            )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
