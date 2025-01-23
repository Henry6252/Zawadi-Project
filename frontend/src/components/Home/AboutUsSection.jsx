import React, { useState, useEffect } from 'react';
import about from '../../assets/about.png';
import about2 from '../../assets/about2.png';
import about3 from '../../assets/about3.png';

const AboutUsSection = () => {
  const [currentImage, setCurrentImage] = useState(about);
  const images = [about, about2, about3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => {
        const currentIndex = images.indexOf(prevImage);
        const nextIndex = (currentIndex + 1) % images.length;
        return images[nextIndex];
      });
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [images]);

  return (
    <section className="flex flex-col lg:flex-row items-center p-10 bg-gradient-to-r from-[#100D28] to-[#1A173A] rounded-lg shadow-lg space-y-6 lg:space-y-0 lg:space-x-10">
      {/* Text Section */}
      <div className="flex-1 order-2 lg:order-1 sm:text-center sm:mb-4">
        <h2 className="text-4xl font-bold text-[#CCF9FF] mb-6 text-shadow-md sm:text-3xl">
          About Us
        </h2>
        <p className="text-lg leading-7 text-white text-shadow-sm sm:text-base">
          At <span className="font-bold text-cyan-300">Zawadii</span>, is an innovative platform 
          that simplifies Competency-Based Curriculum (CBC) management by enabling teachers to 
          efficiently complete assessments and providing parents with regular updates on their 
          children's progress. Our platform is designed to revolutionize learning and schools.
        </p>
      </div>

      {/* Image Section */}
      <div className="flex-1 order-1 lg:order-2 sm:mb-4">
        <img
          className="w-full max-w-[400px] max-h-[300px] rounded-lg shadow-lg object-cover mx-auto"
          src={currentImage}
          alt="About Us"
        />
      </div>
    </section>
  );
};

export default AboutUsSection;
