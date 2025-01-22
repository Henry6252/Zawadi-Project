import React, { useState } from 'react';

const LearningMaterials = () => {
  const [showIntroCard, setShowIntroCard] = useState(true);
  const [viewDetails, setViewDetails] = useState('');

  const handleCloseIntro = () => {
    setShowIntroCard(false);
  };

  const handleViewDetails = (feature) => {
    setViewDetails(feature);
  };

  return (
    <div className="min-h-screen bg-gray-100 relative lg:pl-24">
      {/* Coming Soon Header */}
      <h1 className="text-center text-3xl font-bold py-6 text-gray-800">Coming Soon</h1>

      {/* Intro Card */}
      {showIntroCard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center max-w-sm mx-auto relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
              onClick={handleCloseIntro}
            >
              ✖
            </button>
            <h2 className="text-lg font-bold mb-2">
              Hello There <span className="text-yellow-500">😊</span>
            </h2>
            <p className="text-gray-700 mb-4">These Features are Coming Soon</p>
            <button
              className="text-blue-500 hover:underline"
              onClick={handleCloseIntro}
            >
              Skip
            </button>
          </div>
        </div>
      )}

      {/* Feature Cards */}
      {!showIntroCard && (
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Textbooks', color: 'bg-blue-200' },
              { title: 'All Notes', color: 'bg-green-200' },
              { title: 'Learning AI Assistant', color: 'bg-yellow-200' },
              { title: 'Practice Questions', color: 'bg-red-200' },
            ].map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-lg shadow-lg ${feature.color} hover:scale-105 hover:shadow-xl transition transform`}
              >
                <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                <button
                  className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                  onClick={() => handleViewDetails(feature.title)}
                >
                  View More
                </button>
              </div>
            ))}
          </div>

          {/* View Details Modal */}
          {viewDetails && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-lg p-6 text-center max-w-md mx-auto relative">
                <button
                  className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                  onClick={() => setViewDetails('')}
                >
                  ✖
                </button>
                <h2 className="text-lg font-bold mb-2">{viewDetails}</h2>
                <p className="text-gray-700">
                  This feature is under development. Stay tuned for updates!
                </p>
                <button
                  className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                  onClick={() => setViewDetails('')}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LearningMaterials;
