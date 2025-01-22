import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Communication = ({ schoolId }) => {
  const [communications, setCommunications] = useState([]);

  useEffect(() => {
    fetchCommunications();
  }, []);

  const fetchCommunications = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements?school_id=${schoolId}`);
      setCommunications(response.data);
    } catch (error) {
      console.error('Error fetching communications:', error);
      toast.error('Failed to fetch communications');
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      <ToastContainer />
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Communications</h2>
      <div className="w-full max-w-4xl">
        {communications.map((communication) => (
          <div
            key={communication.id}
            className="mb-4 border border-gray-300 bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              {communication.title}
            </h3>
            <p className="text-sm text-gray-600">{communication.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Communication;
