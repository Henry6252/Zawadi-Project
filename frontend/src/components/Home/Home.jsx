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
import ImpactSection from './ImpactSection';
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
          <div className="mt-28">
            <h1 className="text-4xl md:text-5xl font-bold">Simplify CBC Management Using AI</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              Say goodbye to complicated grade books! Our platform makes CBC management easier by allowing teachers to quickly assess and update student progress. Parents get regular updates, so they never miss out on their children's achievements.
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <button 
                onClick={handleLoginClick}
                className="bg-[#00EFFF] text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-white hover:text-[#00EFFF] border-2 border-transparent hover:border-[#00EFFF] transition">
                Sign In
              </button>
              <button 
                onClick={handleGetStartedClick}
                className="bg-[#FF477E] text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-white hover:text-[#FF477E] border-2 border-transparent hover:border-[#FF477E] transition">
                Get Started
              </button>
            </div>
          </div>
          <img src={bg} alt="Pupils" className="w-4/5 mt-8 max-h-[80vh] object-cover" />
          <EducationSection className="mt-28" />
          <FeatureSection className="mt-28" />
          <div className="flex flex-wrap justify-center gap-6 mt-10 px-4">
            <OfferCard
              icon={<BsFillBookFill />}
              title= "Curriculum Scheme of Work"
              description= "Access structured curriculum schemes to help teachers plan their lessons efficiently."
            
            />
            <OfferCard
              icon={<BsFillClipboardCheckFill />}
              title= "Automated Assessments"
              description= "Perform automated daily CBC assessments and upload evidence for each learner."
            
            />
            <OfferCard
              icon={<BsFillFileEarmarkTextFill />}
              title= "Comprehensive Reporting"
              description= "Generate grade books, weekly and monthly reports, and share updates with guardians."
          
            />
            <OfferCard
              icon={<BsFillBarChartFill />}
              title= "Enhanced Reporting & Analytics"
              description= "Visualize performance trends with analytics for better decision-making."
            
            />
              <OfferCard
              icon={<BsFillPersonCheckFill />}
              title= "Guardian Engagement"
              description= "Keep parents updated with automated weekly and monthly progress reports."
            
            />
              <OfferCard
              icon={<BsFillPeopleFill />}
              title= "Teacher Training Support"
              description="Access professional development resources to improve teaching methods."
           
            />
              <OfferCard
              icon={<BsFillPieChartFill />}
              title= "Resource Management"
              description= "Efficiently manage school resources like classrooms, equipment, and schedules."
            
            />
              <OfferCard
              icon={<BsFillClipboardCheckFill />}
              title= "AI-Powered School Management"
              description= "Streamline administrative tasks with AI-driven solutions."
            
            />
              <OfferCard
              icon={<BsFillBookFill />}
              title= "STEM & Coding Lessons"
              description= "Offer students from our partner schools access to coding, robotics, and AI education to enhance their skills."
            
            />
          </div>
          <TestimonialSection />
          <DemoForm />
          <PricingSection />
          <AboutUsSection />
          <ImpactSection />
          <GetInTouchSection />
          <Footer />
        </div>
      </div>
    </HelmetProvider>
  );
};

export default Home;
