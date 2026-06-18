import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import CourseCard from './CourseCard'

const CoursesSection = () => {
  const { allCourses } = useContext(AppContext)

  return (
    <section id="courses" className='w-full bg-[#071f63] rounded-t-3xl'>
      <div className="py-12 md:py-16 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="mb-8 md:mb-10 text-left">
          <h2 className='text-3xl md:text-5xl font-semibold text-white tracking-normal'>
            Featured Cohorts
          </h2>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6'>
          {allCourses.slice(0, 3).map((course, index) => (
            <div key={index} className="animate-fade-in-up opacity-0" style={{animationDelay: `${index * 0.1}s`}}>
              <CourseCard course={course} variant="cohort" />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10 md:mt-12">
          <Link 
            to={'/course-list'} 
            onClick={() => scrollTo(0,0)} 
            className='inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold 
                       text-white border border-[#2a3f7a] bg-transparent
                       hover:bg-white hover:text-[#0a1744] hover:border-white transition-all duration-300'
          >
            Explore All Courses
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CoursesSection
