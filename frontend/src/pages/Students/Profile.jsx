import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';

const ProfileSection = () => {
  const [parentInfo, setParentInfo] = useState({});
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedData = JSON.parse(localStorage.getItem('parentInfo'));
    const dataTimestamp = localStorage.getItem('dataTimestamp');
    const now = new Date().getTime();
    const oneHour = 1000 * 60 * 60;

    if (!token) {
      navigate('/parent/signin');
    } else if (storedData && dataTimestamp && now - dataTimestamp < oneHour) {
      setParentInfo(storedData);
    } else {
      fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/users/parent/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          setParentInfo(data);
          localStorage.setItem('parentInfo', JSON.stringify(data));
          localStorage.setItem('dataTimestamp', now);
        })
        .catch(() => setError('Failed to fetch profile details'));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/parent/signin');
  };

  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen position-center lg:pl-40">
      <div className="flex-1 p-6 md:p-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Profile Details</h1>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <div className="bg-white shadow-md rounded-lg p-6 max-w-lg">
          <div className="mb-4">
            <label className="block font-semibold text-gray-600">Name:</label>
            <p className="text-gray-800">{parentInfo.username}</p>
          </div>
          <div className="mb-4">
            <label className="block font-semibold text-gray-600">Email:</label>
            <p className="text-gray-800">{parentInfo.email}</p>
          </div>
          <div className="mb-4">
            <label className="block font-semibold text-gray-600">Role:</label>
            <p className="text-gray-800">{parentInfo.role}</p>
          </div>
          <div className="mb-4">
            <label className="block font-semibold text-gray-600">School:</label>
            <p className="text-gray-800">{parentInfo.schoolName}</p>
          </div>
          <button
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded mb-4"
          >
            Edit Profile
          </button>
          <button
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded flex items-center justify-center"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="mr-2" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
