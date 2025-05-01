// Testimonials.jsx
import React, { useState, useEffect } from 'react';
import { testimonialsData } from './testimonialsData';

const TestimonialSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Handle manual navigation
  const goToTestimonial = (index) => {
    setActiveIndex(index);
  };

  // Display 3 testimonials at a time in the carousel on larger screens
  const getVisibleTestimonials = () => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      const index = (activeIndex + i) % testimonialsData.length;
      result.push(testimonialsData[index]);
    }
    return result;
  };

  return (
    <div className="mt-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-2">Testimonials</h2>
        <div className="h-1 w-24 bg-cyan-400 mx-auto mb-6"></div>
        <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
          Hear what educators, parents, and administrators across Kenya are saying about our CBC management platform
        </p>
        
        {/* Mobile display - single testimonial */}
        <div className="md:hidden">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 hover:border-cyan-400 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="relative">
                <img
                  src={testimonialsData[activeIndex].image}
                  alt={testimonialsData[activeIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-cyan-400"
                />
                <div className="absolute -bottom-1 -right-1 bg-cyan-400 text-gray-900 rounded-full w-6 h-6 flex items-center justify-center text-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="font-semibold text-lg">{testimonialsData[activeIndex].name}</p>
                <p className="text-gray-400 text-sm">{testimonialsData[activeIndex].role}</p>
              </div>
            </div>
            <div className="mb-4">
              <svg className="w-8 h-8 text-cyan-400 opacity-50" fill="currentColor" viewBox="0 0 32 32">
                <path d="M10 8c-2.2 0-4 1.8-4 4v10c0 2.2 1.8 4 4 4h10c2.2 0 4-1.8 4-4V12c0-2.2-1.8-4-4-4H10zm1 4c0-0.6 0.4-1 1-1h2c0.6 0 1 0.4 1 1v2c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1v-2zm8 0c0-0.6 0.4-1 1-1h2c0.6 0 1 0.4 1 1v2c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1v-2zm-8 8c0-0.6 0.4-1 1-1h2c0.6 0 1 0.4 1 1v2c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1v-2zm8 0c0-0.6 0.4-1 1-1h2c0.6 0 1 0.4 1 1v2c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1v-2z"></path>
              </svg>
            </div>
            <blockquote className="text-lg italic mb-6">"{testimonialsData[activeIndex].comment}"</blockquote>
            <div className="flex justify-center">
              {testimonialsData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`mx-1 w-2 h-2 rounded-full ${
                    activeIndex === index ? 'bg-cyan-400' : 'bg-gray-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Desktop display - carousel with 3 testimonials */}
        <div className="hidden md:block">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div 
                key={index}
                className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 hover:border-cyan-400 transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-cyan-400"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-cyan-400 text-gray-900 rounded-full w-6 h-6 flex items-center justify-center text-xs">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <svg className="w-8 h-8 text-cyan-400 opacity-50" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M10 8c-2.2 0-4 1.8-4 4v10c0 2.2 1.8 4 4 4h10c2.2 0 4-1.8 4-4V12c0-2.2-1.8-4-4-4H10zm1 4c0-0.6 0.4-1 1-1h2c0.6 0 1 0.4 1 1v2c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1v-2zm8 0c0-0.6 0.4-1 1-1h2c0.6 0 1 0.4 1 1v2c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1v-2zm-8 8c0-0.6 0.4-1 1-1h2c0.6 0 1 0.4 1 1v2c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1v-2zm8 0c0-0.6 0.4-1 1-1h2c0.6 0 1 0.4 1 1v2c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1v-2z"></path>
                  </svg>
                </div>
                <blockquote className="text-base italic mb-4">"{testimonial.comment}"</blockquote>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-8">
            {testimonialsData.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`mx-1 w-3 h-3 rounded-full ${
                  activeIndex <= index && index < activeIndex + 3 ? 'bg-cyan-400' : 'bg-gray-600'
                }`}
                aria-label={`Go to testimonial group starting with ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;
