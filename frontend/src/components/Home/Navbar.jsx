import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from "../../assets/logo.png";

const NavbarComponent = () => {
  const [showLinks, setShowLinks] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/choose-user');
  };

  const handleToggleClick = () => {
    setShowLinks(!showLinks);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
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
    <nav className="fixed top-0 left-0 w-full flex flex-wrap items-center justify-between p-4 bg-[rgba(16,13,40,0.8)] backdrop-blur-sm shadow-lg text-white z-50">
      <img
        src={logo}
        alt="Logo"
        className="w-[150px] h-auto md:absolute md:left-1/2 md:transform md:-translate-x-1/2 md:mb-2"
      />
      {/* Mobile Menu Toggle */}
      <button
        className="text-white text-2xl md:hidden focus:outline-none"
        onClick={handleToggleClick}
        aria-label="Toggle navigation menu"
      >
        {showLinks ? '✖' : '☰'}
      </button>
      {/* Nav Links */}
      <div
        className={`md:flex ${
          showLinks ? 'flex' : 'hidden'
        } flex-col md:flex-row items-center md:space-x-8 space-y-4 md:space-y-0 w-full md:w-auto mt-2 md:mt-0 px-4`}
      >
        <a
          href="/"
          className="font-bold text-lg hover:text-[#00EFFF] transition duration-300"
        >
          Home
        </a>
        {/* Features Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={toggleDropdown}
            className="font-bold text-lg hover:text-[#00EFFF] transition duration-300 flex items-center"
          >
            Features
            <span className="ml-2">{showDropdown ? '▲' : '▼'}</span>
          </button>
          {showDropdown && (
            <div className="absolute left-0 mt-2 bg-[#100D28] p-2 rounded-lg shadow-lg w-[200px] z-50">
              <a
                href="https://zawadii-codes.vercel.app/"
                className="block text-white py-2 px-4 text-sm hover:text-[#00EFFF]"
              >
                Zawadii LMS
              </a>
              <a
                href="https://zawadii-stem-kids.vercel.app/"
                className="block text-white py-2 px-4 text-sm hover:text-[#00EFFF]"
              >
                Zawadii STEM
              </a>
            </div>
          )}
        </div>
        <a
          href="#"
          className="font-bold text-lg hover:text-[#00EFFF] transition duration-300"
        >
          Pricing
        </a>
        <a
        href="https://forms.gle/MCcuBMKzYikoLnub8"
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold text-lg hover:text-[#00EFFF] transition duration-300"
        >
          Request a Demo
        </a>

        <a
          href="/our-partner-schools"
          className="font-bold text-lg hover:text-[#00EFFF] transition duration-300"
        >
          Schools
        </a>
      </div>
      {/* Sign In Button */}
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
