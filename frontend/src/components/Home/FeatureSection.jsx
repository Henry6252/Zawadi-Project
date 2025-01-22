import React, { useState, useEffect } from 'react';
import teacher1 from "../../assets/teacher1.png";
import teacher2 from "../../assets/teacher2.png";
import { BsFillBookFill, BsFillClipboardCheckFill, BsFillFileEarmarkTextFill, BsFillBarChartFill } from 'react-icons/bs';

const FeatureSection = () => {
  const [currentImage, setCurrentImage] = useState(teacher1);
  const images = [teacher1, teacher2];
  let imageIndex = 0;

  useEffect(() => {
    const interval = setInterval(() => {
      imageIndex = (imageIndex + 1) % images.length;
      setCurrentImage(images[imageIndex]);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  return (
    <div className="flex flex-col md:flex-row items-center p-8 bg-gradient-to-r from-[#100D28] to-[#1A173A] rounded-lg shadow-lg text-white w-full">
      <div className="flex-1 min-w-[300px] max-w-[500px] text-center mb-6 md:mb-0 md:mr-8">
        <img 
          src={currentImage} 
          alt="Illustration" 
          className="w-full h-auto rounded-lg shadow-md"
        />
      </div>
      <div className="flex-1 flex flex-wrap justify-around gap-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-start bg-white text-gray-900 p-6 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 w-full max-w-xs"
          >
            <div className="text-blue-500 text-4xl mr-4">{feature.icon}</div>
            <div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const features = [
  {
    icon: <BsFillBookFill />,
    title: "Create Digital Lesson Plans",
    description: "Easy to use pre-filled CBC lesson plans with PCI’s, Key inquiry questions, and suggested learning experiences."
  },
  {
    icon: <BsFillClipboardCheckFill />,
    title: "Perform Daily CBC Assessments",
    description: "Teachers can perform CBC assessments daily and upload evidence to the learner's profile."
  },
  {
    icon: <BsFillFileEarmarkTextFill />,
    title: "Generate Digital CBC Grade Books",
    description: "Generate CBC grade book curated from entire term’s assessments. No more printing of grade books."
  },
  {
    icon: <BsFillBarChartFill />,
    title: "Weekly & Monthly Reports to Guardians",
    description: "Keep guardians informed of their children’s progress more regularly."
  }
];

export default FeatureSection;
