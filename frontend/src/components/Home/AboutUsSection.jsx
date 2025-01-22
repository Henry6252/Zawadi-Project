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
    <section className="flex items-center p-16 bg-gradient-to-r from-[#100D28] to-[#1A173A] rounded-lg shadow-lg text-left space-x-10">
      {/* Text Section */}
      <div className="flex-1 mr-6 sm:mr-0 sm:mb-6">
        <h2 className="text-4xl font-bold text-[#CCF9FF] mb-6 sm:text-3xl text-shadow-md">
          About Us
        </h2>
        <p className="text-lg leading-7 text-white text-shadow-sm sm:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Sed euismod fermentum leo, nec tincidunt nisi hendrerit non.
          Vivamus et pulvinar libero. Nam efficitur, dolor sit amet congue tempus,
          purus ipsum ultrices odio, eget cursus mauris nisi vel arcu. Fusce tempus,
          justo at egestas feugiat, risus leo viverra lorem, quis pretium est libero sed ipsum.
        </p>
      </div>

      {/* Image Section */}
      <div className="flex-1 text-right sm:text-center">
        <img
          className="w-full max-w-[400px] max-h-[300px] rounded-lg shadow-lg object-cover mx-auto"
          src={currentImage}
          alt="About Us"
        />
      </div>
    </section>
  );
}

export default AboutUsSection;
