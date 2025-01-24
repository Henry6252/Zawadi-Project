import React, { useState } from 'react';
import Navbar from './Navbar';
// Import images directly
import zawadiiCofounder from '../../assets/our-partner-schools/zawadii-cofounder.png';
import willingHeartsKids from '../../assets/our-partner-schools/willing-hearts-kids.jpg';
import willingHeartsKids2 from '../../assets/our-partner-schools/willing-hearts-kids2.jpg';
import zawadiiPitching from '../../assets/our-partner-schools/zawadii-pitchimg.png';
import zawadiiTeam from '../../assets/our-partner-schools/zawadii-team.png';

const images = [
  {
    src: zawadiiCofounder,
    title: 'Zawadii Co-Founder',
    details: 'Our Co-founder Pitching in an EdTech Competition',
  },
  {
    src: willingHeartsKids,
    title: 'Willing Hearts School, Nairobi',
    details: 'Our team-mate with the first school to use Zawadii in their day-to-day activities',
  },
  {
    src: willingHeartsKids2,
    title: 'Willing Hearts School, Nairobi',
    details: 'Grade 3 kids of Willing Hearts school',
  },
  {
    src: zawadiiPitching,
    title: 'Team Zawadii Demonstrating',
    details: 'Doing a Demonstration of how zawadii works',
  },
  {
    src: zawadiiTeam,
    title: 'Team Zawadii',
    details: 'Our current full-time team',
  },
];

const OurPartnerSchools = () => {
  const [activeImage, setActiveImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleImageClick = (index) => {
    setActiveImage(images[index]);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setActiveImage(null);
  };

  const handleNavigation = (direction) => {
    const newIndex = (currentIndex + direction + images.length) % images.length;
    setActiveImage(images[newIndex]);
    setCurrentIndex(newIndex);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#100D28] to-[#1A173A] py-12 px-6">
        <Navbar />
      <h2 className="text-center text-3xl font-bold text-white mb-8 pt-12">
        Highlights from Zawadii
      </h2>
      <div className="flex flex-wrap justify-center gap-6">
        {images.map((image, index) => (
          <div
            key={index}
            onClick={() => handleImageClick(index)}
            className="relative cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            <img
              src={image.src}
              alt={image.title}
              className="w-40 h-40 object-cover rounded-lg shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-sm p-2 rounded-b-lg opacity-0 hover:opacity-100 transition-opacity duration-300">
              {image.title}
            </div>
          </div>
        ))}
      </div>

      {activeImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-3/4 max-w-3xl">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-white text-2xl font-bold hover:text-gray-300"
            >
              &times;
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.title}
              className="w-full h-auto rounded-lg shadow-lg"
            />
            <div className="text-white text-center mt-4">
              <h3 className="text-xl font-semibold">{activeImage.title}</h3>
              <p className="text-sm mt-2">{activeImage.details}</p>
            </div>
            <div className="absolute top-1/2 left-4 -translate-y-1/2 text-white text-2xl cursor-pointer hover:text-gray-300">
              <button onClick={() => handleNavigation(-1)}>&lt;</button>
            </div>
            <div className="absolute top-1/2 right-4 -translate-y-1/2 text-white text-2xl cursor-pointer hover:text-gray-300">
              <button onClick={() => handleNavigation(1)}>&gt;</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OurPartnerSchools;
