import React from 'react'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()

  return (
    <section className='relative overflow-hidden bg-white'>
      <div className='grid min-h-[720px] w-full max-w-7xl mx-auto grid-cols-1 lg:grid-cols-[0.95fr_1fr] items-center gap-10 px-5 sm:px-8 pt-8 sm:pt-32 pb-20 lg:pt-36 lg:pb-20'>
        <div className="max-w-[690px] text-left">
          <span className="inline-flex items-center gap-3 rounded-full border border-dashed  bg-white px-5 py-2.5 text-xs sm:text-base font-medium text-[#001a5d]">
            <span className="h-2 w-2 sm:h-3.5 sm:w-3.5 rounded-full bg-[#16b3aa]" />
            Welcome to ElevateU - Your Path to Mastery
          </span>

          <h1 className='mt-8 text-[32px] leading-[1.06] sm:text-[52px] lg:text-[64px] font-semibold tracking-normal text-[#071d63]'>
            Empower your future with courses designed to fit your <span className="text-[#071d63]">ambition</span>
          </h1>

          <p className="mt-6 max-w-[640px] text-sm sm:text-xl text-[#31527c]">
            World-class instructors, interactive content, and a supportive community — everything you need to grow.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <button onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
              className="h-[42px] sm:h-[62px] rounded-xl border border-[#b9c4d8] bg-white px-8 text-xl font-medium text-[#001a5d] hover:bg-[#f7f9fd] transition-colors">
              Learn more
            </button>
            <button onClick={() => navigate('/course-list')}
              className="h-[42px] sm:h-[62px] rounded-xl bg-[#001a5d] px-8 text-xl font-medium text-white hover:bg-[#082875] transition-colors">
              Explore Courses
            </button>
          </div>
        </div>

        <div className="relative mx-auto hidden h-[520px] w-full max-w-[640px] lg:block">
          <div className="absolute left-14 top-6 h-[400px] w-[500px] rotate-[-12deg] rounded-[30px] border-[4px] border-[#123f9a]" />
          <div className="absolute right-4 top-[90px] h-[390px] w-[500px] rounded-[30px] bg-[#7992ca]" />
          <div className="relative ml-20 mt-28 overflow-hidden rounded-[24px] bg-[#001a5d] shadow-[0_28px_70px_rgba(0,26,93,0.22)]">
            <img src={assets.hero_bg} alt="ElevateU learning" className="h-[380px] w-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-[#001a5d]/30" />
          </div>

          {[
            'left-12 top-24',
            'right-0 top-32',
            'left-10 bottom-4',
          ].map((position) => (
            <div key={position} className={`absolute ${position} flex h-14 w-14 items-center justify-center rounded-2xl border-[3px] border-[#d5d5d5] bg-white text-2xl font-bold text-black shadow-[10px_4px_0_#45b6ad]`}>
              {'</>'}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
