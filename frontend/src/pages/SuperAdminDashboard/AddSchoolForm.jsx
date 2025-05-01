import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaSchool, FaMapMarkerAlt, FaUserTie, FaUsers, FaLayerGroup, FaBuilding } from 'react-icons/fa';

const STORAGE_KEY = 'schoolData';
const EXPIRATION_TIME = 60 * 60 * 1000; // 1 hour

const AddSchoolForm = ({ sidebarOpen = true }) => {
  const [form, setForm] = useState({
    name: '',
    address: '',
    director: '',
    location: '',
    numberOfStudents: '',
    plan: 'free',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      const now = new Date().getTime();
      if (now - parsedData.timestamp < EXPIRATION_TIME) {
        setForm(parsedData.data);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`, {
        name: form.name,
        address: form.address,
        director: form.director,
        location: form.location,
        number_of_students: form.numberOfStudents,
        plan: form.plan,
      });

      const now = new Date().getTime();
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ data: form, timestamp: now })
      );

      toast.success('School added successfully!', { 
        autoClose: 2000,
        position: "top-center",
        className: "responsive-toast"
      });
      
      setForm({
        name: '',
        address: '',
        director: '',
        location: '',
        numberOfStudents: '',
        plan: 'free',
      });
    } catch (error) {
      toast.error('Failed to add school. Please try again.', {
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
        
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">School Management</h1>
          <p className="text-gray-600 mt-1">Add new school information to the system</p>
        </div>
        
        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center"> 
            <FaSchool className="mr-2 text-blue-600" />
            Add New School
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaSchool className="inline mr-2" />
                    School Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter school name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaMapMarkerAlt className="inline mr-2" />
                    Address<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Enter school address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaUserTie className="inline mr-2" />
                    Director/Headmaster<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="director"
                    placeholder="Enter director's name"
                    value={form.director}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
              
              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaBuilding className="inline mr-2" />
                    Location<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="location"
                    placeholder="City, State/Province, Country"
                    value={form.location}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaUsers className="inline mr-2" />
                    Number of Students<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="numberOfStudents"
                    placeholder="Enter student count"
                    value={form.numberOfStudents}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaLayerGroup className="inline mr-2" />
                    Subscription Plan<span className="text-red-500">*</span>
                  </label>
                  <select
                    name="plan"
                    value={form.plan}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                  >
                    <option value="free">Free Plan</option>
                    <option value="silver">Silver Plan</option>
                    <option value="gold">Gold Plan</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="p-3 bg-blue-600 text-white rounded-lg text-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center min-w-[120px]"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-t-2 border-b-2 border-white rounded-full animate-spin mr-2"></div>
                    Adding...
                  </>
                ) : (
                  'Add School'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSchoolForm;
