import React, { useEffect, useState } from 'react';

const ImpactSection = () => {
  const [students, setStudents] = useState(0);
  const [team, setTeam] = useState(0);

  // Function to animate the numbers
  const animateNumber = (start, end, duration, setState) => {
    const startTime = performance.now();

    const updateNumber = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1); // Ensure it doesn't exceed 1
      const currentNumber = Math.floor(progress * (end - start) + start);
      setState(currentNumber);

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    };

    requestAnimationFrame(updateNumber);
  };

  useEffect(() => {
    animateNumber(0, 143, 3000, setStudents); // 3 seconds for students
    animateNumber(0, 7, 2000, setTeam); // 2 seconds for team
  }, []);

  return (
    <div className="impact-section bg-[#100D28] py-10 text-white text-center w-full">
      <h2 className="text-3xl font-bold mb-6">Our Impact</h2>
      <div className="flex justify-center gap-16">
        <div className="impact-card">
          <h3 className="text-6xl font-semibold">+{students}</h3>
          <p className="text-xl">Students</p>
        </div>
        <div className="impact-card">
          <h3 className="text-6xl font-semibold">+{team}</h3>
          <p className="text-xl">Our Team</p>
        </div>
      </div>
    </div>
  );
};

export default ImpactSection;

