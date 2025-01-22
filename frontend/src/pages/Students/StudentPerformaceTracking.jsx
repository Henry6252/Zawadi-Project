import React, { useState } from 'react';

const StudentPerformaceTracking = () => {
  const [isCardVisible, setIsCardVisible] = useState(true);

  const handleSkip = () => {
    setIsCardVisible(false);
  };

  const handleClose = () => {
    setIsCardVisible(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Coming Soon Card */}
      {isCardVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg relative">
            <button
              onClick={handleClose}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
            >
              X
            </button>

            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Coming Soon</h3>
              <p className="text-gray-600 mb-4">We're working hard to bring this feature to you. Stay tuned!</p>
              <button
                onClick={handleSkip}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
              >
                Skip
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Coming Soon Page */}
      {!isCardVisible && (
        <div className="w-full text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Coming Soon</h1>
          <p className="text-xl text-gray-600">This feature will be available soon. Please stay tuned!</p>
        </div>
      )}
    </div>
  );
};

export default StudentPerformaceTracking
