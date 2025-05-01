import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const handleZawadiiClick = () => {
    navigate('/login');
  };

  return (
    <footer className="bg-[#100D28] text-white py-12 w-full mt-10">
      <div className="container mx-auto px-6">
        {/* Logo and About Section */}
        <div className="text-center mb-10">
          <h3 className="text-xl font-bold text-[#CCF9FF] mb-1">Zawadii</h3>
          <div className="w-16 h-1 bg-[#00EFFF] mx-auto mb-4"></div>
          <p className="text-gray-300 max-w-lg mx-auto">
            A Kenyan-based EdTech startup building the world's best assessment tool for learning.
          </p>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Links Section */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4 text-[#CCF9FF]">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-[#00EFFF] transition duration-300">Connect</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#00EFFF] transition duration-300">News / Events</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#00EFFF] transition duration-300">Resources</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#00EFFF] transition duration-300">Blog</a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4 text-[#CCF9FF]">Company</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-[#00EFFF] transition duration-300">About Us</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#00EFFF] transition duration-300">Careers</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#00EFFF] transition duration-300">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[#00EFFF] transition duration-300">Terms</a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4 text-[#CCF9FF]">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start">
                <FaMapMarkerAlt className="text-[#00EFFF] mr-3" />
                <span className="text-gray-300">Nairobi, Kenya</span>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <FaPhone className="text-[#00EFFF] mr-3" />
                <span className="text-gray-300">+254 794 203 261</span>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <FaEnvelope className="text-[#00EFFF] mr-3" />
                <span className="text-gray-300">hello@zawadii.org</span>
              </li>
            </ul>

            {/* Social Media Icons */}
            <div className="flex justify-center md:justify-start mt-6 space-x-4">
              <a href="#" className="text-[#00EFFF] hover:text-white transition-colors duration-300">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-[#00EFFF] hover:text-white transition-colors duration-300">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-[#00EFFF] hover:text-white transition-colors duration-300">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-[#00EFFF] hover:text-white transition-colors duration-300">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>
        
        {/* Copyright */}
        <div className="text-center">
          <p 
            className="text-gray-400 hover:text-[#00EFFF] cursor-pointer transition duration-300"
            onClick={handleZawadiiClick}
          >
            &copy; {new Date().getFullYear()} All rights reserved | Zawadii Company
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
