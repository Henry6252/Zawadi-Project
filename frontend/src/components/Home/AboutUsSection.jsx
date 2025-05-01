import React, { useState, useEffect, useRef } from 'react';
import about from '../../assets/about.png';
import about2 from '../../assets/about2.png';
import about3 from '../../assets/about3.png';

const AboutUsSection = () => {
  const [currentImage, setCurrentImage] = useState(about);
  const [activeIndex, setActiveIndex] = useState(0);
  const images = [about, about2, about3];
  const slideshowRef = useRef(null);

  // Handle automatic image transition
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length;
        setCurrentImage(images[nextIndex]);
        return nextIndex;
      });
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [images]);

  // Handle manual image selection
  const selectImage = (index) => {
    setCurrentImage(images[index]);
    setActiveIndex(index);
    
    // Reset the automatic slideshow timer
    if (slideshowRef.current) {
      clearInterval(slideshowRef.current);
      slideshowRef.current = setInterval(() => {
        setActiveIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % images.length;
          setCurrentImage(images[nextIndex]);
          return nextIndex;
        });
      }, 4000);
    }
  };

  return (
    <section id="about-us" className="py-16 md:py-24 px-4 relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#00EFFF]/5 rounded-full blur-3xl -translate-x-1/4 -translate-y-1/4 z-0"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF477E]/5 rounded-full blur-3xl translate-x-1/4 translate-y-1/4 z-0"></div>
      
      {/* Section title with decorative elements */}
      <div className="text-center mb-12 relative z-10">
        <span className="inline-block px-4 py-1 bg-gradient-to-r from-[#1E1A4A] to-[#2A2559] rounded-full text-[#00EFFF] text-sm font-medium mb-3 border border-[#3A3780]/30">
          Our Journey
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          About <span className="text-[#00EFFF]">Zawadii</span>
        </h2>
        <div className="w-24 h-1 bg-[#FF477E] mx-auto rounded-full"></div>
      </div>
      
      {/* Content container */}
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16 relative z-10">
        {/* Image carousel section */}
        <div className="flex-1 order-1 lg:order-1 w-full">
          <div className="relative group">
            {/* Image frame with animation */}
            <div className="bg-gradient-to-br from-[#1E1A4A] to-[#2A2559] p-3 rounded-2xl shadow-xl relative">
              {/* Current image with fade transition */}
              <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  src={currentImage}
                  alt="About Zawadii"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100D28]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 bg-[#00EFFF] text-[#100D28] px-4 py-2 rounded-lg shadow-lg font-bold text-sm">
                Education Innovation
              </div>
            </div>
            
            {/* Image selection indicators */}
            <div className="flex justify-center mt-4 gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => selectImage(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeIndex === index 
                      ? 'bg-[#00EFFF] w-8' 
                      : 'bg-gray-400 hover:bg-gray-300'
                  }`}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Text content section */}
        <div className="flex-1 order-2 lg:order-2">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#00EFFF]">Revolutionizing Education Management</h3>
            
            <p className="text-lg leading-relaxed text-gray-300">
              At <span className="font-bold text-[#00EFFF]">Zawadii</span>, we're transforming how schools manage the Competency-Based Curriculum (CBC) through innovative technology solutions.
            </p>
            
            <p className="text-lg leading-relaxed text-gray-300">
              Our platform enables teachers to efficiently complete assessments while providing parents with regular, meaningful updates on their children's academic journey and progress.
            </p>
            
            {/* Feature highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="flex items-start">
                <div className="bg-[#00EFFF] p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#100D28]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-200">Simple and intuitive CBC management</p>
              </div>
              <div className="flex items-start">
                <div className="bg-[#00EFFF] p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#100D28]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-200">Regular progress updates for parents</p>
              </div>
              <div className="flex items-start">
                <div className="bg-[#00EFFF] p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#100D28]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-200">AI-powered assessment tools</p>
              </div>
              <div className="flex items-start">
                <div className="bg-[#00EFFF] p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#100D28]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-200">STEM education integration</p>
              </div>
            </div>
            
            {/* CTA button */}
            <button className="mt-6 bg-gradient-to-r from-[#00EFFF] to-[#00BFCC] text-white font-bold py-3 px-8 rounded-lg hover:shadow-lg hover:shadow-[#00EFFF]/30 transition-all duration-300 transform hover:-translate-y-1">
              Learn More About Our Mission
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
