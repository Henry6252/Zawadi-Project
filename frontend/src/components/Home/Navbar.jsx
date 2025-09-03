import React, { useState, useEffect, useRef } from 'react'; 
import { useNavigate } from 'react-router-dom';
import logo from "../../assets/logo.png";

const NavbarComponent = () => {
  const [showLinks, setShowLinks] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAppsDropdown, setShowAppsDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const appsDropdownRef = useRef(null);
  const navRef = useRef(null);
  const navigate = useNavigate();

  // Replace these URLs with your actual Google Drive direct download links
  const LMS_DOWNLOAD_URL = "https://github.com/yatunyi15075/ZawadiiLMSApp/releases/download/v1.0.0/Zawadii.AI.apk";
  const PARENT_CBC_DOWNLOAD_URL = "https://github.com/yatunyi15075/Real_Zawadii_Parent_App/releases/download/v1.0.0/Zawadii.Parent.apk";

  const handleLoginClick = () => {
    navigate('/choose-user');
  };

  const handleToggleClick = () => {
    setShowLinks(!showLinks);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
    setShowAppsDropdown(false); // Close apps dropdown when features dropdown opens
  };

  const toggleAppsDropdown = () => {
    setShowAppsDropdown(!showAppsDropdown);
    setShowDropdown(false); // Close features dropdown when apps dropdown opens
  };

  const handleAppDownload = (appType) => {
    const downloadUrl = appType === 'lms' ? LMS_DOWNLOAD_URL : PARENT_CBC_DOWNLOAD_URL;
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = appType === 'lms' ? 'Zawadii_LMS.apk' : 'Parent_CBC_App.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowAppsDropdown(false);
  };

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
      if (appsDropdownRef.current && !appsDropdownRef.current.contains(event.target)) {
        setShowAppsDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutsideNav = (event) => {
      if (navRef.current && !navRef.current.contains(event.target) && showLinks) {
        setShowLinks(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutsideNav);
    return () => document.removeEventListener('mousedown', handleClickOutsideNav);
  }, [showLinks]);

  return (
    <nav 
      ref={navRef}
      className={`fixed top-0 left-0 w-full flex flex-wrap items-center justify-between p-3 md:py-4 md:px-6 
        ${scrolled 
          ? 'bg-[rgba(16,13,40,0.95)] shadow-lg' 
          : 'bg-[rgba(16,13,40,0.8)] backdrop-blur-sm'} 
        transition-all duration-300 text-white z-50`}
    >
      <div className="flex items-center justify-between w-full md:w-auto">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="w-[130px] h-auto transition-all duration-300"
          />
        </a>
        
        {/* Mobile Menu Toggle */}
        <button
          className="text-white md:hidden focus:outline-none hover:text-[#00EFFF] transition duration-300 p-2 rounded-md bg-[rgba(0,0,0,0.2)]"
          onClick={handleToggleClick}
          aria-label="Toggle navigation menu"
        >
          {showLinks ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Nav Links - Desktop */}
      <div className="hidden md:flex items-center justify-center flex-grow space-x-1 lg:space-x-6">
        <a
          href="/"
          className="font-medium text-base py-2 px-3 rounded-md hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-300 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Home
        </a>
        
        {/* Features Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={toggleDropdown}
            className="font-medium text-base py-2 px-3 rounded-md hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-300 flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            Features
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {showDropdown && (
            <div className="absolute left-0 mt-2 bg-[#100D28] rounded-lg shadow-xl w-[240px] z-50 overflow-hidden border border-gray-700 transform transition-all duration-300 scale-100 opacity-100">
              <div className="h-1 bg-gradient-to-r from-[#00EFFF] to-[#0066FF]"></div>
              <div className="p-2">
                <a
                  href="https://zawadii-learn.me/"
                  className="block text-white py-3 px-4 text-sm hover:bg-[rgba(0,239,255,0.1)] rounded-md hover:text-[#00EFFF] transition duration-200 flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  Zawadii LMS
                </a>
                <a
                  href="https://zawadii-codes.vercel.app/"
                  className="block text-white py-3 px-4 text-sm hover:bg-[rgba(0,239,255,0.1)] rounded-md hover:text-[#00EFFF] transition duration-200 flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                  Zawadii STEM
                </a>
              </div>
            </div>
          )}
        </div>
        
        <a
          href="#" 
          className="font-medium text-base py-2 px-3 rounded-md hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-300 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Pricing
        </a>
        
        <a
          href="https://forms.gle/MCcuBMKzYikoLnub8"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-base py-2 px-3 rounded-md hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-300 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Request a Demo
        </a>
        
        <a
          href="/our-partner-schools"
          className="font-medium text-base py-2 px-3 rounded-md hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-300 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2-2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          Schools
        </a>

        {/* Our Apps Dropdown */}
        <div className="relative" ref={appsDropdownRef}>
          <button
            onClick={toggleAppsDropdown}
            className="font-medium text-base py-2 px-3 rounded-md hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-300 flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Our Apps
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 transition-transform duration-300 ${showAppsDropdown ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {showAppsDropdown && (
            <div className="absolute left-0 mt-2 bg-[#100D28] rounded-lg shadow-xl w-[240px] z-50 overflow-hidden border border-gray-700 transform transition-all duration-300 scale-100 opacity-100">
              <div className="h-1 bg-gradient-to-r from-[#00EFFF] to-[#0066FF]"></div>
              <div className="p-2">
                <button
                  onClick={() => handleAppDownload('lms')}
                  className="w-full text-left block text-white py-3 px-4 text-sm hover:bg-[rgba(0,239,255,0.1)] rounded-md hover:text-[#00EFFF] transition duration-200 flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download LMS App
                </button>
                <button
                  onClick={() => handleAppDownload('parent-cbc')}
                  className="w-full text-left block text-white py-3 px-4 text-sm hover:bg-[rgba(0,239,255,0.1)] rounded-md hover:text-[#00EFFF] transition duration-200 flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Parent CBC App
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sign In Button */}
      <div className="hidden md:block">
        <button
          onClick={handleLoginClick}
          className="bg-gradient-to-r from-[#00EFFF] to-[#0066FF] text-white font-bold py-2 px-6 rounded-lg hover:shadow-lg hover:shadow-[rgba(0,239,255,0.3)] transform hover:-translate-y-0.5 transition duration-300 text-sm flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          Sign In
        </button>
      </div>

      {/* Mobile Menu - Bottom Sheet Style */}
      {showLinks && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden flex justify-center items-end">
          <div className="bg-gradient-to-t from-[#0A0820] to-[#141236] w-full max-h-[80vh] overflow-y-auto rounded-t-xl shadow-xl animate-slide-up">
            <div className="flex justify-center py-3 border-b border-gray-800">
              <div className="w-10 h-1 bg-gray-600 rounded-full"></div>
            </div>
            
            <div className="p-4">
              <div className="flex justify-between items-center mb-6">
                <p className="text-lg font-bold text-cyan-400">Menu</p>
                <button 
                  onClick={() => setShowLinks(false)}
                  className="text-gray-400 hover:text-white p-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                <a
                  href="/"
                  className="bg-[rgba(16,13,40,0.8)] p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span className="font-medium text-sm">Home</span>
                </a>
                
                <button
                  onClick={toggleDropdown}
                  className="bg-[rgba(16,13,40,0.8)] p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                  <span className="font-medium text-sm">Features</span>
                </button>
                
                <a
                  href="#"
                  className="bg-[rgba(16,13,40,0.8)] p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-medium text-sm">Pricing</span>
                </a>
                
                <a
                  href="https://forms.gle/MCcuBMKzYikoLnub8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[rgba(16,13,40,0.8)] p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium text-sm">Demo</span>
                </a>
                
                <a
                  href="/our-partner-schools"
                  className="bg-[rgba(16,13,40,0.8)] p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="font-medium text-sm">Schools</span>
                </a>

                {/* Our Apps Mobile Button */}
                <button
                  onClick={toggleAppsDropdown}
                  className="bg-[rgba(16,13,40,0.8)] p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-[rgba(0,239,255,0.1)] hover:text-[#00EFFF] transition duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium text-sm">Our Apps</span>
                </button>
              </div>
              
              {/* Features Dropdown in Mobile View */}
              {showDropdown && (
                <div className="bg-[rgba(0,0,0,0.2)] rounded-lg p-4 mb-6 border-l-2 border-cyan-400">
                  <p className="text-sm font-medium text-gray-400 mb-3">Our Products</p>
                  <div className="grid grid-cols-1 gap-3">
                    <a
                      href="https://zawadii-learn.me"
                      className="flex items-center p-3 rounded-lg bg-[rgba(16,13,40,0.6)] hover:bg-[rgba(0,239,255,0.1)]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C
                         4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <div>
                        <p className="font-medium text-sm">Zawadii LMS</p>
                        <p className="text-xs text-gray-400">Learning management system</p>
                      </div>
                    </a>
                    
                    <a
                      href="https://zawadii-codes.vercel.app/"
                      className="flex items-center p-3 rounded-lg bg-[rgba(16,13,40,0.6)] hover:bg-[rgba(0,239,255,0.1)]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                      <div>
                        <p className="font-medium text-sm">Zawadii STEM</p>
                        <p className="text-xs text-gray-400">Science & technology education</p>
                      </div>
                    </a>
                  </div>
                </div>
              )}

              {/* Apps Dropdown in Mobile View */}
              {showAppsDropdown && (
                <div className="bg-[rgba(0,0,0,0.2)] rounded-lg p-4 mb-6 border-l-2 border-cyan-400">
                  <p className="text-sm font-medium text-gray-400 mb-3">Download Our Apps</p>
                  <div className="grid grid-cols-1 gap-3">
                    <button
                      onClick={() => handleAppDownload('lms')}
                      className="flex items-center p-3 rounded-lg bg-[rgba(16,13,40,0.6)] hover:bg-[rgba(0,239,255,0.1)]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      <div>
                        <p className="font-medium text-sm">LMS App</p>
                        <p className="text-xs text-gray-400">Download for Android</p>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => handleAppDownload('parent-cbc')}
                      className="flex items-center p-3 rounded-lg bg-[rgba(16,13,40,0.6)] hover:bg-[rgba(0,239,255,0.1)]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      <div>
                        <p className="font-medium text-sm">Parent CBC App</p>
                        <p className="text-xs text-gray-400">Download for Android</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
              
              <button
                onClick={handleLoginClick}
                className="bg-gradient-to-r from-[#00EFFF] to-[#0066FF] text-white font-bold py-3 px-6 rounded-lg w-full hover:shadow-lg hover:shadow-[rgba(0,239,255,0.3)] transition duration-300 flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Sign In
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarComponent;
