import React, { useState, useEffect } from 'react';
import teacher1 from "../../assets/teacher1.png";
import teacher2 from "../../assets/teacher2.png";
import { BsFillBookFill, BsFillClipboardCheckFill, BsFillFileEarmarkTextFill, BsFillBarChartFill } from 'react-icons/bs';

const FeatureSection = () => {
  const [currentImage, setCurrentImage] = useState(teacher1);
  const [activeIndex, setActiveIndex] = useState(0);
  const images = [teacher1, teacher2];

  useEffect(() => {
    const interval = setInterval(() => {
      const newIndex = (activeIndex + 1) % images.length;
      setActiveIndex(newIndex);
      setCurrentImage(images[newIndex]);
    }, 3000); // Change image every 3 seconds
    
    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [activeIndex]);

  const features = [
    {
      icon: <BsFillBookFill />,
      title: "Create Digital Lesson Plans",
      description: "Easy to use pre-filled CBC lesson plans with PCI's, Key inquiry questions, and suggested learning experiences."
    },
    {
      icon: <BsFillClipboardCheckFill />,
      title: "Perform Daily CBC Assessments",
      description: "Teachers can perform CBC assessments daily and upload evidence to the learner's profile."
    },
    {
      icon: <BsFillFileEarmarkTextFill />,
      title: "Generate Digital CBC Grade Books",
      description: "Generate CBC grade book curated from entire term's assessments. No more printing of grade books."
    },
    {
      icon: <BsFillBarChartFill />,
      title: "Weekly & Monthly Reports to Guardians",
      description: "Keep guardians informed of their children's progress more regularly."
    }
  ];

  return (
    <div className="my-24 px-4 md:px-8 lg:px-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Key <span className="text-[#00EFFF]">Features</span>
        </h2>
        <div className="w-24 h-1 bg-[#FF477E] mx-auto mb-6 rounded-full"></div>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Our platform provides powerful tools that simplify CBC management for educators and schools
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-12 bg-gradient-to-br from-[#1E1A4A] to-[#2A2559] p-8 md:p-12 rounded-2xl shadow-2xl border border-[#3A3780]/30">
        <div className="flex-1 min-w-[300px] max-w-[500px] text-center">
          <div className="relative">
            <img
              src={currentImage}
              alt="Teacher illustration"
              className="w-full h-auto rounded-xl shadow-xl border-4 border-white/10 transition-all duration-500 ease-in-out"
            />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'bg-[#00EFFF] w-6' : 'bg-white/50'
                  }`}
                  onClick={() => {
                    setActiveIndex(idx);
                    setCurrentImage(images[idx]);
                  }}
                />
              ))}
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#FF477E] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
              CBC Management
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-100 text-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/80 group"
              >
                <div className="flex items-start">
                  <div className="p-3 rounded-full bg-gradient-to-r from-[#00EFFF] to-[#00BFCC] text-white mr-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">{feature.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;
