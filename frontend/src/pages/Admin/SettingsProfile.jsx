import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';

const SettingsProfile = () => {
  const [adminInfo, setAdminInfo] = useState({});
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchProfileData = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/admin/signin');
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/users/admin/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch profile details');

      const data = await response.json();
      setAdminInfo(data);

      localStorage.setItem(
        'adminInfo',
        JSON.stringify({
          ...data,
          timestamp: Date.now(),
        })
      );
    } catch (error) {
      setError('Failed to fetch profile details');
    }
  };

  const loadProfileData = () => {
    const storedData = localStorage.getItem('adminInfo');
    const token = localStorage.getItem('token');

    if (storedData) {
      const parsedData = JSON.parse(storedData);
      const isDataStale = Date.now() - parsedData.timestamp > 10 * 60 * 1000; // 10 mins expiration

      if (!isDataStale) {
        setAdminInfo(parsedData);
        return;
      }
    }

    fetchProfileData();
  };

  useEffect(() => {
    loadProfileData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('adminInfo');
    navigate('/admin/signin');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-6 md:p-8">
        <h1 className="text-2xl font-semibold text-gray-700 mb-4 text-center">Profile Details</h1>
        {error && <p className="text-red-500 text-center">{error}</p>}
        <div className="space-y-4">
          <div>
            <label className="font-medium text-gray-600">Name:</label>
            <p className="text-gray-800">{adminInfo.username}</p>
          </div>
          <div>
            <label className="font-medium text-gray-600">Email:</label>
            <p className="text-gray-800">{adminInfo.email}</p>
          </div>
          <div>
            <label className="font-medium text-gray-600">Role:</label>
            <p className="text-gray-800">{adminInfo.role}</p>
          </div>
          <div>
            <label className="font-medium text-gray-600">School Name:</label>
            <p className="text-gray-800">{adminInfo.schoolName}</p>
          </div>
        </div>
        <button
          className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-all"
          onClick={() => console.log('Edit Profile')}
        >
          Edit Profile
        </button>
        <button
          className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default SettingsProfile;
