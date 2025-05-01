import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaUser, FaEnvelope, FaLock, FaSchool, FaUserShield } from 'react-icons/fa';

// Define constants for cache expiration
const CACHE_EXPIRATION_TIME = 5 * 60 * 1000; // 5 minutes

const AdminForm = ({ sidebarOpen = true }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    school_id: '',
  });
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingSchools, setFetchingSchools] = useState(true);

  useEffect(() => {
    const fetchSchools = async () => {
      setFetchingSchools(true);
      const cachedSchools = localStorage.getItem('schools');
      const cacheTimestamp = localStorage.getItem('schools_cache_timestamp');

      if (cachedSchools && cacheTimestamp) {
        const cacheAge = Date.now() - parseInt(cacheTimestamp, 10);
        if (cacheAge < CACHE_EXPIRATION_TIME) {
          setSchools(JSON.parse(cachedSchools));
          setFetchingSchools(false);
          return;
        }
      }

      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`);
        setSchools(response.data);
        localStorage.setItem('schools', JSON.stringify(response.data));
        localStorage.setItem('schools_cache_timestamp', Date.now().toString());
      } catch (error) {
        console.error('Error fetching schools:', error);
        toast.error('Failed to load schools. Please refresh the page.', {
          position: "top-center",
          className: "responsive-toast"
        });
      } finally {
        setFetchingSchools(false);
      }
    };

    fetchSchools();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.username || !formData.email || !formData.password || !formData.school_id) {
      toast.error('Please fill in all required fields', {
        position: "top-center",
        className: "responsive-toast"
      });
      return;
    }
    
    setLoading(true);
    try {
      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/users/create-admin`, {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        school_id: formData.school_id,
      });
      
      toast.success('Admin created successfully!', {
        position: "top-center",
        className: "responsive-toast",
        autoClose: 2000
      });
      
      // Reset form
      setFormData({
        username: '',
        email: '',
        password: '',
        school_id: '',
      });
      
      // Clear cached schools to ensure consistency
      localStorage.removeItem('schools');
      localStorage.removeItem('schools_cache_timestamp');
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to create admin. Please try again.';
      toast.error(`Error: ${errorMessage}`, {
        position: "top-center",
        className: "responsive-toast"
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Custom Toast Container with responsive styling */}
        <ToastContainer 
          position="top-center"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          toastClassName="responsive-toast"
          style={{
            width: 'auto',
            maxWidth: '90%'
          }}
        />
        
        {/* Add custom styles for responsive toast in head */}
        <style jsx global>{`
          .responsive-toast {
            font-size: 0.9rem;
            max-width: 90vw;
            width: auto;
          }
          
          @media (min-width: 768px) {
            .responsive-toast {
              font-size: 1rem;
              max-width: 500px;
            }
          }
        `}</style>
        
        {/* Form Card with included header */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 max-w-2xl mx-auto">
          {/* Header inside the card */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center">
              <FaUserShield className="mr-2 text-blue-600" />
              Admin Management
            </h1>
            <p className="text-gray-600 mt-1">Create new admin accounts for schools</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                  <FaUser className="inline mr-2" />
                  Username<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="Enter admin username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  <FaEnvelope className="inline mr-2" />
                  Email<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter admin email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  <FaLock className="inline mr-2" />
                  Password<span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="school_id" className="block text-sm font-medium text-gray-700 mb-1">
                  <FaSchool className="inline mr-2" />
                  Select School<span className="text-red-500">*</span>
                </label>
                {fetchingSchools ? (
                  <div className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center">
                    <div className="w-5 h-5 border-t-2 border-b-2 border-blue-500 rounded-full animate-spin mr-2"></div>
                    <span className="text-gray-500">Loading schools...</span>
                  </div>
                ) : (
                  <select
                    id="school_id"
                    name="school_id"
                    value={formData.school_id}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                    required
                  >
                    <option value="">Select School</option>
                    {schools.map((school) => (
                      <option key={school.id} value={school.id}>
                        {school.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
            
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading || fetchingSchools}
                className={`p-3 bg-blue-600 text-white rounded-lg text-md font-medium transition-colors flex items-center justify-center min-w-[120px] ${
                  loading || fetchingSchools ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700'
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-t-2 border-b-2 border-white rounded-full animate-spin mr-2"></div>
                    Creating...
                  </>
                ) : (
                  'Create Admin'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminForm;

