import React from 'react'
import { useNavigate } from 'react-router-dom'

const CallToAction = () => {
  const navigate = useNavigate()

  return (
    <section className='w-full' >
      <div className='max-w-5xl mx-auto px-5 sm:px-8 py-16 md:py-20'>
        <div className='rounded-2xl px-6 sm:px-10 md:px-14 py-10 sm:py-12 md:py-14 text-center relative overflow-hidden'
             style={{ background: 'linear-gradient(135deg, #0f2260 0%, #1a3a8a 50%, #1565c0 100%)' }}>
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full opacity-20" 
               style={{ background: 'radial-gradient(circle, #4fc3f7, transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full opacity-10" 
               style={{ background: 'radial-gradient(circle, #7c4dff, transparent 70%)' }} />
          
          <div className="relative z-10">
            <h2 className='text-lg sm:text-xl md:text-3xl font-bold text-white tracking-tight leading-snug'>
              Start your learning journey
              <span style={{ color: '#4fc3f7' }}> today</span>
            </h2>
            <p className='text-white/50 mt-2 sm:mt-3 text-xs sm:text-sm max-w-md mx-auto leading-relaxed'>
              Join thousands of learners already transforming their careers with expert-led courses.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-3 mt-5 sm:mt-6'>
              <button 
                onClick={() => { navigate('/course-list'); scrollTo(0,0) }}
                className='px-6 py-2.5 rounded-xl text-sm font-semibold text-[#0a1744] bg-white 
                           hover:bg-[#4fc3f7] hover:text-white transition-all duration-300 w-full sm:w-auto'
              >
                Explore Courses
              </button>
              <button 
                onClick={() => navigate('/course-list')}
                className='flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium 
                           text-white/70 border border-white/20 hover:border-[#4fc3f7]/50 hover:text-[#4fc3f7] hover:bg-white/5
                           transition-all duration-300 w-full sm:w-auto'
              >
                Learn More
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction