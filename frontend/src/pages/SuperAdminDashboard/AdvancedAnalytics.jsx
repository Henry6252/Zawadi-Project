import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bar } from 'react-chartjs-2';
import { 
  FaChartBar, 
  FaSchool, 
  FaUserGraduate, 
  FaChalkboardTeacher,
  FaMoneyBillWave,
  FaReceipt,
  FaPiggyBank,
  FaMapMarkerAlt,
  FaPlus,
  FaSearch
} from 'react-icons/fa';

const AdvancedAnalytics = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [schools, setSchools] = useState([]);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [newSchool, setNewSchool] = useState({
    name: '',
    location: '',
    number_of_students: '',
    teachers: '',
    revenue: '',
    expenses: ''
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredSchools, setFilteredSchools] = useState([]);

  useEffect(() => {
    fetchSchools();
  }, []);

  useEffect(() => {
    // Filter schools when search term changes
    if (schools.length > 0) {
      const filtered = schools.filter(school => 
        school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        school.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredSchools(filtered);
    }
  }, [searchTerm, schools]);

  const fetchSchools = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`);
      setSchools(response.data);
      setFilteredSchools(response.data);
      // No toast notification for GET requests
    } catch (error) {
      console.error('Error fetching schools:', error);
      // No toast notification for GET errors
    } finally {
      setLoading(false);
    }
  };

  const handleSchoolSelect = (school) => {
    setSelectedSchool(school);
  };

  const resetForm = () => {
    setNewSchool({
      name: '',
      location: '',
      number_of_students: '',
      teachers: '',
      revenue: '',
      expenses: ''
    });
  };

  const handleAddSchool = async (e) => {
    e.preventDefault();
    const { name, location, number_of_students, teachers, revenue, expenses } = newSchool;

    if (
      name.trim() !== '' &&
      location.trim() !== '' &&
      number_of_students !== '' &&
      teachers !== '' &&
      revenue !== '' &&
      expenses !== ''
    ) {
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`,
          {
            ...newSchool,
            profit: parseInt(revenue) - parseInt(expenses)
          }
        );
        setSchools([...schools, response.data]);
        toast.success('School added successfully', { 
          autoClose: 2000,
          position: "top-center",
          className: "responsive-toast"
        });
        resetForm();
      } catch (error) {
        console.error('Error adding school:', error);
        toast.error('Failed to add school', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
    } else {
      toast.error('Please fill in all required fields', {
        position: "top-center",
        className: "responsive-toast"
      });
    }
  };

  const calculateRegionData = () => {
    const regions = {};
    schools.forEach((school) => {
      const region = school.location;
      if (regions[region]) {
        regions[region] += 1;
      } else {
        regions[region] = 1;
      }
    });

    return {
      labels: Object.keys(regions),
      data: Object.values(regions),
    };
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Advanced Analytics</h1>
          <p className="text-gray-600 mt-1">View and manage school statistics and analytics</p>
        </div>
        
        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaPlus className="mr-2 text-blue-600" />
            Add New School
          </h2>
          
          <form onSubmit={handleAddSchool} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* School Basic Info */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaSchool className="inline mr-2" />
                    School Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter school name"
                    value={newSchool.name}
                    onChange={(e) => setNewSchool({ ...newSchool, name: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaMapMarkerAlt className="inline mr-2" />
                    Location/Region<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="School location or region"
                    value={newSchool.location}
                    onChange={(e) => setNewSchool({ ...newSchool, location: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaUserGraduate className="inline mr-2" />
                    Number of Students<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Enter total number of students"
                    value={newSchool.number_of_students}
                    onChange={(e) => setNewSchool({ ...newSchool, number_of_students: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
              
              {/* School Financial Info */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaChalkboardTeacher className="inline mr-2" />
                    Number of Teachers<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Enter total number of teachers"
                    value={newSchool.teachers}
                    onChange={(e) => setNewSchool({ ...newSchool, teachers: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaMoneyBillWave className="inline mr-2" />
                    Revenue ($)<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Annual revenue"
                    value={newSchool.revenue}
                    onChange={(e) => setNewSchool({ ...newSchool, revenue: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaReceipt className="inline mr-2" />
                    Expenses ($)<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Annual expenses"
                    value={newSchool.expenses}
                    onChange={(e) => setNewSchool({ ...newSchool, expenses: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0 pt-4">
              <button
                type="submit"
                className="p-3 bg-blue-600 text-white rounded-lg text-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                Add School
              </button>
              
              <button
                type="button"
                onClick={resetForm}
                className="p-3 bg-gray-200 text-gray-800 rounded-lg text-md font-medium hover:bg-gray-300 transition-colors"
              >
                Clear Form
              </button>
            </div>
          </form>
        </div>
        
        {/* Analytics Dashboard */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4 md:mb-0">
              <FaChartBar className="mr-2 text-blue-600" />
              School Analytics
            </h2>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search schools..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading schools...</p>
            </div>
          ) : filteredSchools.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaSchool className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No schools found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "No schools have been added yet"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* School List */}
              <div className="lg:col-span-1">
                <h3 className="text-md font-medium text-gray-700 mb-3">Select a School</h3>
                <div className="overflow-y-auto max-h-96 pr-2">
                  <ul className="space-y-2">
                    {filteredSchools.map((school) => (
                      <li key={school.id}>
                        <button
                          onClick={() => handleSchoolSelect(school)}
                          className={`w-full text-left p-3 rounded-lg transition-all ${
                            selectedSchool && selectedSchool.id === school.id
                              ? 'bg-blue-100 text-blue-700 border border-blue-300'
                              : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          <div className="flex items-center">
                            <FaSchool className={`mr-2 ${
                              selectedSchool && selectedSchool.id === school.id ? 'text-blue-600' : 'text-gray-500'
                            }`} />
                            <div>
                              <p className="font-medium">{school.name}</p>
                              <p className="text-sm text-gray-500">{school.location}</p>
                            </div>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Chart and Info */}
              <div className="lg:col-span-2">
                {selectedSchool ? (
                  <div className="space-y-6">
                    {/* School Info */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">{selectedSchool.name}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="flex items-center text-blue-600 mb-1">
                            <FaUserGraduate className="mr-2" />
                            <span className="text-xs uppercase font-semibold">Students</span>
                          </div>
                          <p className="text-lg font-bold">{selectedSchool.number_of_students}</p>
                        </div>
                        
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="flex items-center text-green-600 mb-1">
                            <FaChalkboardTeacher className="mr-2" />
                            <span className="text-xs uppercase font-semibold">Teachers</span>
                          </div>
                          <p className="text-lg font-bold">{selectedSchool.teachers}</p>
                        </div>
                        
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="flex items-center text-amber-600 mb-1">
                            <FaMapMarkerAlt className="mr-2" />
                            <span className="text-xs uppercase font-semibold">Location</span>
                          </div>
                          <p className="text-lg font-bold">{selectedSchool.location}</p>
                        </div>
                        
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="flex items-center text-emerald-600 mb-1">
                            <FaMoneyBillWave className="mr-2" />
                            <span className="text-xs uppercase font-semibold">Revenue</span>
                          </div>
                          <p className="text-lg font-bold">${selectedSchool.revenue}</p>
                        </div>
                        
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="flex items-center text-red-600 mb-1">
                            <FaReceipt className="mr-2" />
                            <span className="text-xs uppercase font-semibold">Expenses</span>
                          </div>
                          <p className="text-lg font-bold">${selectedSchool.expenses}</p>
                        </div>
                        
                        <div className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="flex items-center text-purple-600 mb-1">
                            <FaPiggyBank className="mr-2" />
                            <span className="text-xs uppercase font-semibold">Profit</span>
                          </div>
                          <p className="text-lg font-bold">${selectedSchool.revenue - selectedSchool.expenses}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Chart */}
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <h4 className="text-md font-medium text-gray-700 mb-3">Schools by Region</h4>
                      <div className="h-64">
                        <Bar
                          data={{
                            labels: calculateRegionData().labels,
                            datasets: [
                              {
                                label: 'Number of Schools',
                                data: calculateRegionData().data,
                                backgroundColor: [
                                  'rgba(59, 130, 246, 0.6)', // Blue
                                  'rgba(16, 185, 129, 0.6)', // Green
                                  'rgba(245, 158, 11, 0.6)', // Yellow
                                  'rgba(239, 68, 68, 0.6)',  // Red
                                  'rgba(139, 92, 246, 0.6)', // Purple
                                ],
                                borderColor: [
                                  'rgba(59, 130, 246, 1)', 
                                  'rgba(16, 185, 129, 1)',
                                  'rgba(245, 158, 11, 1)',
                                  'rgba(239, 68, 68, 1)',
                                  'rgba(139, 92, 246, 1)',
                                ],
                                borderWidth: 1,
                              },
                            ],
                          }}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: {
                                display: false,
                              },
                            },
                            scales: {
                              y: {
                                beginAtZero: true,
                                ticks: {
                                  precision: 0,
                                },
                                title: {
                                  display: true,
                                  text: 'Number of Schools',
                                },
                              },
                              x: {
                                title: {
                                  display: true,
                                  text: 'Region',
                                },
                              },
                            },
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-center text-gray-500">
                      <FaChartBar className="mx-auto text-4xl mb-3 text-gray-400" />
                      <p>Select a school to view analytics</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvancedAnalytics;
