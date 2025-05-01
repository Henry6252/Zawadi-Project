import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaUserFriends, FaUser, FaEnvelope, FaLock, FaSchool, FaChild, FaPlus, FaTimes, FaSearch } from 'react-icons/fa';

const ParentForm = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    school_id: '',
  });

  const [children, setChildren] = useState([{ student_id: '' }]);
  const [message, setMessage] = useState('');
  const [schools, setSchools] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQueries, setSearchQueries] = useState(Array(1).fill(''));
  const [showSearch, setShowSearch] = useState(Array(1).fill(false));

  // Local storage utilities
  const LOCAL_STORAGE_KEY = {
    SCHOOLS: 'schools_data',
    UNASSIGNED_STUDENTS: 'unassigned_students_data',
  };

  const DATA_EXPIRATION_TIME = 30 * 60 * 1000; // 30 minutes

  const getAuthToken = () => localStorage.getItem('token');

  const getFromLocalStorage = (key) => {
    const data = localStorage.getItem(key);
    if (data) {
      const parsedData = JSON.parse(data);
      const currentTime = new Date().getTime();
      if (currentTime - parsedData.timestamp < DATA_EXPIRATION_TIME) {
        return parsedData.data;
      }
    }
    return null;
  };

  const setToLocalStorage = (key, data) => {
    const timestampedData = {
      data,
      timestamp: new Date().getTime(),
    };
    localStorage.setItem(key, JSON.stringify(timestampedData));
  };

  const fetchSchools = async () => {
    setLoading(true);
    const cachedSchools = getFromLocalStorage(LOCAL_STORAGE_KEY.SCHOOLS);
    if (cachedSchools) {
      setSchools(cachedSchools);
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`);
      setSchools(response.data);
      setToLocalStorage(LOCAL_STORAGE_KEY.SCHOOLS, response.data);
    } catch (error) {
      console.error('Error fetching schools:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUnassignedStudents = async () => {
    setLoading(true);
    try {
      const token = getAuthToken();
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students/unassigned`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      setStudents(response.data);
      setToLocalStorage(LOCAL_STORAGE_KEY.UNASSIGNED_STUDENTS, response.data);
    } catch (error) {
      console.error('Error fetching unassigned students:', error);
    } finally {
      setLoading(false);
    }
  };

  // Initial data loading
  useEffect(() => {
    fetchSchools();
    fetchUnassignedStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleChildChange = (index, e) => {
    const newChildren = [...children];
    newChildren[index].student_id = e.target.value;
    setChildren(newChildren);
  };

  const handleAddChild = () => {
    setChildren([...children, { student_id: '' }]);
    setSearchQueries([...searchQueries, '']);
    setShowSearch([...showSearch, false]);
  };

  const handleRemoveChild = (index) => {
    const newChildren = [...children];
    newChildren.splice(index, 1);
    setChildren(newChildren);
    
    const newSearchQueries = [...searchQueries];
    newSearchQueries.splice(index, 1);
    setSearchQueries(newSearchQueries);
    
    const newShowSearch = [...showSearch];
    newShowSearch.splice(index, 1);
    setShowSearch(newShowSearch);
  };

  const toggleSearch = (index) => {
    const newShowSearch = [...showSearch];
    newShowSearch[index] = !newShowSearch[index];
    setShowSearch(newShowSearch);
  };

  const handleSearchChange = (index, e) => {
    const newSearchQueries = [...searchQueries];
    newSearchQueries[index] = e.target.value;
    setSearchQueries(newSearchQueries);
  };

  const filteredStudents = (index) => {
    if (!searchQueries[index]) return students;
    
    return students.filter(student => 
      student.name.toLowerCase().includes(searchQueries[index].toLowerCase())
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/users/create-parent`, {
        ...formData,
        children,
      });
      
      // Clear form after successful submission
      setFormData({
        username: '',
        email: '',
        password: '',
        school_id: '',
      });
      setChildren([{ student_id: '' }]);
      setSearchQueries(['']);
      setShowSearch([false]);
      
      // Show success message
      setMessage(response.data.message);
      toast.success('Parent created successfully!', {
        autoClose: 2000,
        position: "top-center",
        className: "responsive-toast"
      });
      
      // Clear cache and refresh data
      localStorage.removeItem(LOCAL_STORAGE_KEY.UNASSIGNED_STUDENTS);
      await fetchUnassignedStudents();
      
    } catch (error) {
      setMessage('Error: ' + (error.response?.data?.error || error.message));
      toast.error('Parent creation failed.', {
        position: "top-center",
        className: "responsive-toast"
      });
    }
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Custom Toast Container */}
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Parent Management</h1>
          <p className="text-gray-600 mt-1">Create parent accounts and link them to students</p>
        </div>
        
        {/* Loading indicator */}
        {loading ? (
          <div className="text-center py-10">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            <p className="mt-3 text-gray-600">Loading data...</p>
          </div>
        ) : (
          /* Form Card */
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaUserFriends className="mr-2 text-blue-600" />
              Create Parent Account
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* Parent Info Section */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaUser className="inline mr-2" />
                      Username<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="username"
                      name="username"
                      placeholder="Enter username"
                      value={formData.username}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaEnvelope className="inline mr-2" />
                      Email<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaLock className="inline mr-2" />
                      Password<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaSchool className="inline mr-2" />
                      School<span className="text-red-500">*</span>
                    </label>
                    <select
                      id="school_id"
                      name="school_id"
                      value={formData.school_id}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                    >
                      <option value="">Select School</option>
                      {schools.map((school) => (
                        <option key={school.id} value={school.id}>
                          {school.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                {/* Children Section */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                      <FaChild className="mr-2" />
                      Children<span className="text-red-500">*</span>
                    </label>
                    
                    <div className="space-y-3">
                      {children.map((child, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="flex-grow relative">
                              {showSearch[index] ? (
                                <div className="relative">
                                  <input
                                    type="text"
                                    placeholder="Search for a student..."
                                    value={searchQueries[index]}
                                    onChange={(e) => handleSearchChange(index, e)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all pr-10"
                                  />
                                  <FaSearch className="absolute top-1/2 transform -translate-y-1/2 right-3 text-gray-400" />
                                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                                    {filteredStudents(index).length > 0 ? (
                                      filteredStudents(index).map((student) => (
                                        <div
                                          key={student.id}
                                          className="p-2 hover:bg-blue-50 cursor-pointer"
                                          onClick={() => {
                                            const newChildren = [...children];
                                            newChildren[index].student_id = student.id;
                                            setChildren(newChildren);
                                            toggleSearch(index);
                                          }}
                                        >
                                          {student.name}
                                        </div>
                                      ))
                                    ) : (
                                      <div className="p-2 text-gray-500">No matching students found</div>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <div className="relative">
                                  <select
                                    value={child.student_id}
                                    onChange={(e) => handleChildChange(index, e)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white pr-10"
                                  >
                                    <option value="">Select Child</option>
                                    {students.map((student) => (
                                      <option key={student.id} value={student.id}>
                                        {student.name}
                                      </option>
                                    ))}
                                  </select>
                                  <button
                                    type="button"
                                    onClick={() => toggleSearch(index)}
                                    className="absolute top-1/2 transform -translate-y-1/2 right-3 text-gray-500 hover:text-blue-600"
                                    title="Search for student"
                                  >
                                    <FaSearch />
                                  </button>
                                </div>
                              )}
                            </div>
                            
                            {children.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveChild(index)}
                                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                                title="Remove Child"
                              >
                                <FaTimes />
                              </button>
                            )}
                          </div>
                          
                          {showSearch[index] && (
                            <button
                              type="button"
                              onClick={() => toggleSearch(index)}
                              className="text-xs text-blue-600 hover:text-blue-800"
                            >
                              Switch back to dropdown
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    {students.length > 0 ? (
                      <button
                        type="button"
                        onClick={handleAddChild}
                        className="mt-3 flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <FaPlus className="mr-1" /> Add Another Child
                      </button>
                    ) : (
                      <p className="mt-3 text-sm text-orange-600">No unassigned students available.</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors inline-flex items-center"
                  disabled={students.length === 0}
                >
                  <FaUserFriends className="mr-2" /> Create Parent Account
                </button>
                
                {message && (
                  <div className={`mt-4 p-3 rounded-lg ${message.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                    {message}
                  </div>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ParentForm;

