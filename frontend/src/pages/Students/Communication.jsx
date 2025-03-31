import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Communication = ({ schoolId }) => {
  const [communications, setCommunications] = useState([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    fetchCommunications();
  }, []);

  const fetchCommunications = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`);
      setCommunications(response.data);
    } catch (error) {
      console.error('Error fetching announcements:', error);
      toast.error('Failed to load communications');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">
      <ToastContainer position="top-right" autoClose={3000} />
      
      <div className="max-w-5xl mx-auto">
        <header className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800">Communications</h2>
          <div className="mt-2 h-1 w-24 bg-blue-500 mx-auto rounded-full"></div>
        </header>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-pulse flex space-x-4">
              <div className="rounded-full bg-gray-300 h-12 w-12"></div>
              <div className="flex-1 space-y-4 py-1">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                </div>
              </div>
            </div>
          </div>
        ) : communications.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">No communications available at this time.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {communications.map((communication) => (
              <div
                key={communication.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden border-l-4 border-blue-500"
              >
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {communication.announcement}
                  </h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {communication.section}
                    </span>
                    <span className="text-sm text-gray-500">
                      {communication.date ? new Date(communication.date).toLocaleDateString() : ''}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Communication;
