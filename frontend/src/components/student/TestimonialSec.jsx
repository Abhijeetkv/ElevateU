import React from 'react'
import { dummyTestimonial } from '../../assets/assets'

const TestimonialSec = () => {
  return (
    <section className='w-full' style={{ background: '#060e2e' }}>
      <div className='py-16 md:py-20 px-5 sm:px-8 max-w-6xl mx-auto'>
        <div className="text-center max-w-lg mx-auto mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold 
                          bg-white/5 text-[#4fc3f7] 
                          border border-[#2a3f7a] mb-3 uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className='text-2xl md:text-4xl font-bold text-white tracking-tight'>
            Loved by <span style={{ color: '#4fc3f7' }}>learners</span>
          </h2>
          <p className='text-white/40 mt-3 text-sm leading-relaxed'>
            Hear from our learners as they share their journeys of growth with ElevateU.
          </p>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto'>
          {dummyTestimonial.map((testimonial, index) => (
            <div key={index} 
              className='rounded-xl overflow-hidden transition-all duration-300 hover:translate-y-[-3px]'
              style={{ background: '#0f2260', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className='flex items-center gap-3 p-4' style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}>
                <img className='h-10 w-10 rounded-full ring-2 ring-[#1a3a8a] shadow-sm object-cover' 
                     src={testimonial.image} alt={testimonial.name} />
                <div>
                  <h3 className='text-sm font-semibold text-white'>{testimonial.name}</h3>
                  <p className='text-[11px] text-white/40'>{testimonial.role}</p>
                </div>
              </div>
              <div className='p-4'>
                <div className='flex gap-0.5 mb-3'>
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-3.5 h-3.5 ${i < Math.floor(testimonial.rating) ? 'text-amber-400' : 'text-white/10'}`} 
                         fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className='text-xs text-white/50 leading-relaxed'>"{testimonial.feedback}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialSec