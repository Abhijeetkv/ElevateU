import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import SearchBar from '../../components/student/SearchBar.jsx'
import { useParams } from 'react-router-dom'
import CourseCard from '../../components/student/CourseCard.jsx'
import Footer from '../../components/student/Footer.jsx'

const CoursesList = () => {
  const {navigate, allCourses} = useContext(AppContext)
  const {input} = useParams()
  const [filteredCourses, setFilteredCourses] = useState([])

  useEffect(() => {
     if(allCourses && allCourses.length > 0){
      const tempCourses = allCourses.slice()
      input ?
      setFilteredCourses(tempCourses.filter(item => item.courseTitle.toLowerCase().includes(input.toLowerCase())))
      : setFilteredCourses(tempCourses)
     }
  }, [allCourses, input])

  return (
    <>
      <div className='pt-24 sm:pt-28 md:pt-32 pb-16 px-5 sm:px-8 max-w-7xl mx-auto'>
        <div className='flex md:flex-row flex-col gap-5 items-start justify-between w-full mb-8'>
          <div>
            <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight'>
              Explore Courses
            </h1>
            <p className='text-gray-400 mt-1.5 text-sm'>
              <span onClick={() => navigate('/')} className='text-primary-500 cursor-pointer hover:text-primary-700 transition-colors'>Home</span>
              <span className="mx-2 text-gray-300">/</span>
              <span className="text-gray-500">Courses</span>
            </p>
          </div>
          <SearchBar data={input}/>
        </div>

        {input && (
          <div className='inline-flex items-center gap-3 px-3 py-1.5 rounded-lg 
                         bg-primary-50 border border-primary-100 
                         text-primary-700 mb-6'>
            <p className="text-sm font-medium">{input}</p>
            <button onClick={() => navigate('/course-list')}
              className="w-5 h-5 rounded-full bg-primary-200/60 hover:bg-primary-300 
                        flex items-center justify-center transition-colors">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <p className="text-sm text-gray-400 mb-5 font-medium">
          {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} found
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
          {filteredCourses.map((course, index) => (
            <div key={index} className="animate-fade-in-up opacity-0" style={{animationDelay: `${index * 0.05}s`}}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-gray-400 font-medium">No courses found</p>
            <p className="text-gray-300 text-sm mt-1">Try a different search term</p>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}

export default CoursesList