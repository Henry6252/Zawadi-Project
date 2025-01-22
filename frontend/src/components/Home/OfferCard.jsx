import React from 'react';

const OfferCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white text-gray-900 p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 w-full max-w-xs">
      <div className="text-4xl text-blue-500 mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm">{description}</p>
    </div>
  );
};

export default OfferCard;
