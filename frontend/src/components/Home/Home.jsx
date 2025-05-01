import React from 'react';
import { useNavigate } from 'react-router-dom';
import bg from "../../assets/bg.png";
import { BsFillBookFill, BsFillClipboardCheckFill, BsFillFileEarmarkTextFill, BsFillBarChartFill, BsFillPersonCheckFill, BsFillPeopleFill, BsFillPieChartFill } from 'react-icons/bs';

import OfferCard from './OfferCard';
import DemoForm from './DemoForm';
import PricingSection from './PricingSection';
import AboutUsSection from './AboutUsSection';
import GetInTouchSection from './GetInTouchSection';
import Footer from './Footer';
import FeatureSection from './FeatureSection';
import EducationSection from './EducationSection';
import NavbarComponent from './Navbar';
import TestimonialSection from './TestimonialSection';
import { HelmetProvider } from 'react-helmet-async';
import SEO from '../SEO';

const Home = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/choose-user');
  };

  const handleGetStartedClick = () => {
    window.open("https://forms.gle/MCcuBMKzYikoLnub8", "_blank");
  };

  const cardData = [
    {
      icon: <BsFillBookFill />,
      title: "Curriculum Scheme of Work",
      description: "Access structured curriculum schemes to help teachers plan their lessons efficiently."
    },
    {
      icon: <BsFillClipboardCheckFill />,
      title: "Automated Assessments",
      description: "Perform automated daily CBC assessments and upload evidence for each learner."
    },
    {
      icon: <BsFillFileEarmarkTextFill />,
      title: "Comprehensive Reporting",
      description: "Generate grade books, weekly and monthly reports, and share updates with guardians."
    },
    {
      icon: <BsFillBarChartFill />,
      title: "Enhanced Analytics",
      description: "Visualize performance trends with analytics for better decision-making."
    },
    {
      icon: <BsFillPersonCheckFill />,
      title: "Guardian Engagement",
      description: "Keep parents updated with automated weekly and monthly progress reports."
    },
    {
      icon: <BsFillPeopleFill />,
      title: "Teacher Training Support",
      description: "Access professional development resources to improve teaching methods."
    },
    {
      icon: <BsFillPieChartFill />,
      title: "Resource Management",
      description: "Efficiently manage school resources like classrooms, equipment, and schedules."
    },
    {
      icon: <BsFillClipboardCheckFill />,
      title: "AI-Powered Management",
      description: "Streamline administrative tasks with AI-driven solutions."
    },
    {
      icon: <BsFillBookFill />,
      title: "STEM & Coding Lessons",
      description: "Offer students access to coding, robotics, and AI education to enhance their skills."
    }
  ];

  return (
    <HelmetProvider>
      <div 
        className="bg-gradient-to-br from-[#100D28] to-[#1A173A] min-h-screen text-white"
      >
        <SEO
          title="Zawadii - Simplify CBC Management Using AI"
          description="Empower schools with AI-powered CBC management and STEM education for kids. Revolutionize learning and school administration with Zawadii.tech."
          keywords="school management, AI, CBC curriculum, coding for kids, robotics, AI education"
          url="https://zawadii.tech"
          image="/frontend/src/assets/zawadi-logo3.png"
        />
        <NavbarComponent />
        <div className="flex flex-col items-center text-center px-4">
          {/* Enhanced Hero Section */}
          <div className="relative w-full max-w-7xl mx-auto mt-16 md:mt-24 pb-16 md:pb-24">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-[#00EFFF]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 z-0"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FF477E]/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 z-0"></div>
            
            {/* Content Container */}
            <div className="relative z-10 px-4 md:px-8">
              {/* Badge */}
              <div className="inline-block mb-6 px-4 py-2 bg-gradient-to-r from-[#1E1A4A] to-[#2A2559] rounded-full border border-[#3A3780]/50 shadow-lg">
                <span className="text-[#00EFFF] font-medium">AI-Powered Education Platform</span>
              </div>
              
              {/* Heading with Highlight */}
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Simplify 
                <span className="relative mx-3">
                  <span className="relative z-10 text-[#00EFFF]">CBC Management</span>
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-[#FF477E]/20 rounded-lg -z-0"></span>
                </span>
                Using AI
              </h1>
              
              {/* Description */}
              <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed">
                Say goodbye to complicated grade books! Our platform makes CBC management easier by allowing teachers to quickly assess and update student progress. Parents get regular updates, so they never miss out on their children's achievements.
              </p>
              
              {/* CTA Buttons with Enhanced Design */}
              <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                <button 
                  onClick={handleLoginClick}
                  className="bg-[#00EFFF] text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-white hover:text-[#00EFFF] border-2 border-transparent hover:border-[#00EFFF] transition-all duration-300 shadow-lg hover:shadow-[#00EFFF]/30 flex items-center justify-center gap-2">
                  <span>Sign In</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button 
                  onClick={handleGetStartedClick}
                  className="bg-[#FF477E] text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-white hover:text-[#FF477E] border-2 border-transparent hover:border-[#FF477E] transition-all duration-300 shadow-lg hover:shadow-[#FF477E]/30 flex items-center justify-center gap-2">
                  <span>Get Started</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              
              {/* Stats Banner */}
              <div className="flex flex-wrap justify-center gap-6 mt-12 mb-6">
                <div className="text-center p-4">
                  <p className="text-4xl font-bold text-[#00EFFF]">95%</p>
                  <p className="text-sm text-gray-300 mt-1">Teacher Satisfaction</p>
                </div>
                <div className="text-center p-4">
                  <p className="text-4xl font-bold text-[#00EFFF]">3+</p>
                  <p className="text-sm text-gray-300 mt-1">Schools Using Zawadii</p>
                </div>
                <div className="text-center p-4">
                  <p className="text-4xl font-bold text-[#00EFFF]">400+</p>
                  <p className="text-sm text-gray-300 mt-1">Students Impacted</p>
                </div>
              </div>
            </div>
            
            {/* Enhanced Image Container */}
            <div className="relative mt-12 md:mt-16 px-4 md:px-8 z-10">
              <div className="bg-gradient-to-br from-[#1E1A4A] to-[#2A2559] p-2 md:p-3 rounded-2xl shadow-2xl max-w-5xl mx-auto">
                <img 
                  src={bg} 
                  alt="Students learning with Zawadii" 
                  className="w-full h-auto object-cover rounded-xl shadow-inner"
                />
                <div className="absolute -bottom-4 -right-4 bg-[#FF477E] text-white px-4 py-2 rounded-lg shadow-lg font-medium text-sm md:text-base hidden md:block">
                  Empowering Education with AI
                </div>
              </div>
            </div>
          </div>
          
          <EducationSection className="mt-28" />
          <FeatureSection className="mt-28" />

          {/* Improved Card Section */}
          <div className="mt-24 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">Our Comprehensive <span className="text-[#00EFFF]">Services</span></h2>
            <div className="w-24 h-1 bg-[#FF477E] mx-auto mb-12 rounded-full"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-8 max-w-7xl mx-auto">
              {cardData.map((card, index) => (
                <div 
                  key={index} 
                  className="bg-gradient-to-br from-[#1E1A4A] to-[#2A2559] rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-[#3A3780]/30"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-full bg-gradient-to-r from-[#00EFFF] to-[#00BFCC] text-white mr-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl">{card.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{card.title}</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{card.description}</p>
                  <div className="mt-4 flex justify-end">
                    <span className="text-[#00EFFF] cursor-pointer hover:text-white transition-colors duration-300 text-sm font-medium">Learn more →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <TestimonialSection /> 
          <DemoForm />
          <PricingSection />
          <AboutUsSection />
          <GetInTouchSection />
          <Footer />
        </div>
      </div>
    </HelmetProvider>
  );
};

export default Home;
