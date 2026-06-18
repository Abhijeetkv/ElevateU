import React, { useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { Link } from 'react-router-dom'

const CourseCard = ({course, variant = 'default'}) => {
    const {currency, calculateRating} = React.useContext(AppContext)
    const [selectedCurrency, setSelectedCurrency] = useState('INR')
    const educatorName = course.educator && typeof course.educator === 'object' ? course.educator.name : 'Instructor';
    const ratings = course.courseRatings || [];
    const rating = calculateRating({...course, courseRatings: ratings});
    const discountedPrice = Math.round(course.coursePrice - course.discount * course.coursePrice / 100);
    const originalPrice = course.coursePrice;
    const usdToInr = 83;
    const formatCohortPrice = (amount) => {
      if (selectedCurrency === 'USD') return `$${Number(amount).toFixed(2)}`
      return `₹${Math.round(Number(amount) * usdToInr).toLocaleString('en-IN')}`
    }

    if (variant === 'cohort') {
      return (
        <div className='cohort-card'>
          <div className="cohort-card-thumbnail">
            <img 
              src={course.courseThumbnail} 
              alt={course.courseTitle}
            />
          </div>

          {/* Content */}
          <div className='cohort-card-content'>
            <h3 className='cohort-card-title'>
              {course.courseTitle}
            </h3>
            <p className='cohort-card-description'>
              {course.courseDescription 
                ? course.courseDescription.replace(/<[^>]*>/g, '').substring(0, 110) + '...'
                : educatorName
              }
            </p>
            
            <div className="cohort-card-price-row">
              <div className="cohort-card-price-group">
                <span className='cohort-card-price'>{formatCohortPrice(discountedPrice)}</span>
                {course.discount > 0 && (
                  <span className='cohort-card-original-price'>{formatCohortPrice(originalPrice)}</span>
                )}
              </div>
              {course.discount > 0 && <span className='cohort-card-discount'>{course.discount}% off</span>}
            </div>

            <div className="cohort-card-currency">
              <select value={selectedCurrency} onChange={(e) => setSelectedCurrency(e.target.value)}>
                <option value="INR">INR</option>
                <option value="USD">USD</option>
              </select>
            </div>

            <Link 
              to={`/course/${course._id}`} 
              onClick={() => scrollTo(0,0)}
              className='cohort-card-btn'
            >
              View Details
            </Link>
          </div>
        </div>
      )
    }

    // Default variant — original light card style
    return (
      <Link 
        to={`/course/${course._id}`} 
        onClick={() => scrollTo(0,0)} 
        className='group card-hover rounded-xl overflow-hidden 
                   bg-white border border-[#e5e9f2] 
                   shadow-sm transition-all duration-300'
      >
        {/* Thumbnail */}
        <div className="relative overflow-hidden">
          <img className='w-full h-40 sm:h-44 object-cover transition-transform duration-700 group-hover:scale-105' 
               src={course.courseThumbnail} alt={course.courseTitle} />
          {course.discount > 0 && (
            <span className="absolute top-3 left-3 px-2 py-0.5 bg-red-500 text-white text-[10px] 
                            font-bold rounded-md uppercase tracking-wide shadow-md">
              {course.discount}% OFF
            </span>
          )}
        </div>

        {/* Content */}
        <div className='p-4 space-y-2'>
          <h3 className='text-base font-semibold text-[#071d63] line-clamp-2 leading-snug 
                         group-hover:text-[#ff3b30] transition-colors'>
            {course.courseTitle}
          </h3>
          <p className='text-xs text-[#31527c]/70 font-medium'>{educatorName}</p>
          
          {/* Rating */}
          <div className='flex items-center gap-1.5'>
            <span className="text-sm font-bold text-amber-500">{rating || '—'}</span>
            <div className='flex gap-0.5'>
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'text-amber-400' : 'text-gray-200'}`} 
                     fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className='text-xs text-gray-400'>({ratings.length})</span>
          </div>
          
          {/* Price */}
          <div className="flex items-center gap-2 pt-1">
            <p className='text-lg font-bold text-[#071d63]'>{currency}{discountedPrice}</p>
            {course.discount > 0 && (
              <p className='text-sm text-gray-400 line-through'>{currency}{course.coursePrice}</p>
            )}
          </div>
        </div>
      </Link>
    )
}

export default CourseCard
