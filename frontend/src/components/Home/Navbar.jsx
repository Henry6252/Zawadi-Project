import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import bg1 from "../../assets/bg1.png";

const NavbarComponent = () => {
  const [showLinks, setShowLinks] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false); // For dropdown visibility
  const dropdownRef = useRef(null); // Reference to the dropdown
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/choose-user');
  };

  const handleToggleClick = () => {
    setShowLinks(!showLinks);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown); // Toggle dropdown visibility
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full flex items-center justify-between p-4 bg-[rgba(16,13,40,0.8)] backdrop-blur-sm shadow-lg text-white z-50">
      <img src={bg1} alt="Logo" className="w-[150px] h-auto md:absolute md:left-1/2 md:transform md:-translate-x-1/2 md:mb-2" />
      <button
        className="text-white text-2xl md:hidden"
        onClick={handleToggleClick}
      >
        {showLinks ? '✖' : '☰'}
      </button>
      <div
        className={`md:flex ${showLinks ? 'flex' : 'hidden'} md:flex-row flex-col items-center md:space-x-8 space-y-4 md:space-y-0 w-full md:w-auto mt-2 md:mt-0 px-4`}
      >
        {/* Features Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={toggleDropdown}
            className="font-bold text-lg hover:text-[#00EFFF] transition duration-300 flex items-center"
          >
            Features
            <span className="ml-2">{showDropdown ? '▲' : '▼'}</span> {/* Up and Down arrow */}
          </button>
          {showDropdown && (
            <div className="absolute left-0 mt-2 bg-[#100D28] p-2 rounded-lg shadow-lg w-[200px]">
              <a href="https://zawadii-codes.vercel.app/" className="block text-white py-2 px-4 text-sm hover:text-[#00EFFF]">Zawadii LMS</a>
              <a href="https://zawadii-stem-kids.vercel.app/" className="block text-white py-2 px-4 text-sm hover:text-[#00EFFF]">Zawadii STEM</a>
            </div>
          )}
        </div>
        <a href="#" className="font-bold text-lg hover:text-[#00EFFF] transition duration-300">Pricing</a>
        <a href="#" className="font-bold text-lg hover:text-[#00EFFF] transition duration-300">Request a Demo</a>
      </div>
      <div className="flex items-center mr-2 pr-10 md:mr-0 md:pl-2">
        <button
          onClick={handleLoginClick}
          className="bg-[#00EFFF] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#00D0E0] transform hover:scale-105 transition duration-300 text-lg"
        >
          Sign In
        </button>
      </div>
    </nav>
  );
};

export default NavbarComponent;
