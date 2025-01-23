import React from 'react';
import { testimonialsData } from './testimonialsData'; // DRY import for all images and data

const TestimonialSection = () => {
  return (
    <div className="mt-20 bg-gray-900 text-white py-16 px-4 sm:px-8">
      <h2 className="text-3xl font-bold text-center text-cyan-400 mb-12">What Our Users Are Saying</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-xs sm:max-w-sm hover:scale-105 transition-transform duration-300"
          >
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <blockquote className="italic text-center mb-2">"{testimonial.comment}"</blockquote>
            <p className="font-semibold text-center">{testimonial.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialSection;
