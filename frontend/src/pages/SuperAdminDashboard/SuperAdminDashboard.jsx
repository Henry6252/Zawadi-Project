
// SuperAdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bell, Search, User, ChevronDown, Calendar, TrendingUp, FileText, School, Menu, Eye, Edit, Trash2 } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SuperAdminSidebar from './Sidebar';

export default function SuperAdminDashboard() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('schools');
  const [sidebarOpen, setSidebarOpen] = useState(false); // Default closed on mobile
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  // Data states
  const [schools, setSchools] = useState([]);
  const [filteredSchools, setFilteredSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [schoolsPerPage] = useState(5);
  const [dashboardStats, setDashboardStats] = useState({
    totalSchools: 0,
    activeSubscriptions: 0,
    expiredSubscriptions: 0,
    totalRevenue: 0,
    activeTrend: 0,
    expiredTrend: 0,
    revenueTrend: 0
  });

  const DATA_EXPIRATION_TIME = 3600000; // 1 hour in milliseconds

  useEffect(() => {
    fetchSchools();
    fetchDashboardStats();
  }, []);

  useEffect(() => {
    // Filter schools based on active tab and search term
    let filtered = schools;
    
    if (activeTab === 'active') {
      filtered = schools.filter(school => school.status === 'Active');
    } else if (activeTab === 'expired') {
      filtered = schools.filter(school => school.status === 'Expired');
    }
    
    if (searchTerm) {
      filtered = filtered.filter(school => 
        school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        school.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredSchools(filtered);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, schools, activeTab]);

  const fetchSchools = async () => {
    setLoading(true);
    const storedData = localStorage.getItem('admin_schools');
    const timestamp = localStorage.getItem('admin_schools_timestamp');

    if (storedData && timestamp && (Date.now() - timestamp < DATA_EXPIRATION_TIME)) {
      const data = JSON.parse(storedData);
      setSchools(data);
      setFilteredSchools(data);
      setLoading(false);
    } else {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`);
        // Transform data to match our required format if necessary
        const transformedData = response.data.map(school => ({
          id: school.id,
          name: school.name,
          email: school.email || `admin@${school.name.toLowerCase().replace(/\s+/g, '')}.edu`,
          status: school.plan === 'Expired' ? 'Expired' : 'Active',
          students: school.number_of_students,
          lastLogin: school.last_login || new Date().toISOString().split('T')[0],
          // Add plan field - randomly assign one of the available plans
          plan: school.plan || getRandomPlan()
        }));
        
        setSchools(transformedData);
        setFilteredSchools(transformedData);
        localStorage.setItem('admin_schools', JSON.stringify(transformedData));
        localStorage.setItem('admin_schools_timestamp', Date.now().toString());
      } catch (error) {
        console.error('Error fetching schools:', error);
        toast.error('Failed to fetch schools. Please try again.', {
          position: "top-center",
          className: "responsive-toast"
        });
      } finally {
        setLoading(false);
      }
    }
  };

  // Function to get a random plan for sample data
  const getRandomPlan = () => {
    const plans = ['Free', 'Basic', 'Standard', 'Premium'];
    return plans[Math.floor(Math.random() * plans.length)];
  };

  // Get price based on plan
  const getPlanPrice = (plan) => {
    switch(plan) {
      case 'Free': return 0;
      case 'Basic': return 5000;
      case 'Standard': return 7500;
      case 'Premium': return 9000;
      default: return 0;
    }
  };

  const fetchDashboardStats = async () => {
    const storedStats = localStorage.getItem('dashboard_stats');
    const timestamp = localStorage.getItem('dashboard_stats_timestamp');

    if (storedStats && timestamp && (Date.now() - timestamp < DATA_EXPIRATION_TIME)) {
      setDashboardStats(JSON.parse(storedStats));
    } else {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/dashboard/stats`);
        const stats = response.data;
        setDashboardStats(stats);
        localStorage.setItem('dashboard_stats', JSON.stringify(stats));
        localStorage.setItem('dashboard_stats_timestamp', Date.now().toString());
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        // If API fails, calculate stats from schools data
        if (schools.length > 0) {
          const active = schools.filter(s => s.status === 'Active').length;
          const expired = schools.filter(s => s.status === 'Expired').length;
          
          // Calculate revenue based on school plans
          const revenue = schools.reduce((total, school) => {
            return total + getPlanPrice(school.plan);
          }, 0);
          
          const calculatedStats = {
            totalSchools: schools.length,
            activeSubscriptions: active,
            expiredSubscriptions: expired,
            totalRevenue: revenue,
            activeTrend: 5, // Default values since we don't have trend data
            expiredTrend: 2,
            revenueTrend: 8.5
          };
          
          setDashboardStats(calculatedStats);
          localStorage.setItem('dashboard_stats', JSON.stringify(calculatedStats));
          localStorage.setItem('dashboard_stats_timestamp', Date.now().toString());
        }
      }
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleViewSchool = (id) => {
    // Navigate to school details page
    window.location.href = `/admin/schools/${id}`;
  };

  const handleEditSchool = (id) => {
    // Navigate to school edit page
    window.location.href = `/admin/schools/${id}/edit`;
  };

  const handleDeleteSchool = async (id) => {
    if (window.confirm('Are you sure you want to delete this school?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools/${id}`);
        // Update local data
        const updatedSchools = schools.filter(school => school.id !== id);
        setSchools(updatedSchools);
        setFilteredSchools(prevFiltered => prevFiltered.filter(school => school.id !== id));
        
        // Update local storage
        localStorage.setItem('admin_schools', JSON.stringify(updatedSchools));
        localStorage.setItem('admin_schools_timestamp', Date.now().toString());
        
        // Refresh dashboard stats
        fetchDashboardStats();
        
        toast.success('School deleted successfully!', {
          position: "top-center",
          autoClose: 2000,
          className: "responsive-toast"
        });
      } catch (error) {
        console.error('Error deleting school:', error);
        toast.error('Failed to delete school. Please try again.', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
    }
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  // Get current schools for pagination
  const indexOfLastSchool = currentPage * schoolsPerPage;
  const indexOfFirstSchool = indexOfLastSchool - schoolsPerPage;
  const currentSchools = filteredSchools.slice(indexOfFirstSchool, indexOfLastSchool);
  const totalPages = Math.ceil(filteredSchools.length / schoolsPerPage);

  // Pagination controls
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Format currency to Kenyan Shillings
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(value);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50 lg:pl-36 lg:pr-6">
      {/* Toast Container for notifications */}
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
      />
      
      {/* Mobile overlay when sidebar is open */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-20 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar - responsive positioning */}
      <div className={`fixed inset-y-0 left-0 z-30 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <SuperAdminSidebar onToggle={toggleSidebar} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full lg:ml-36">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm z-10 sticky top-0">
          <div className="flex items-center justify-between px-4 py-4">
            <div className="flex items-center">
              {/* Mobile menu toggle */}
              <button 
                onClick={toggleSidebar}
                className="mr-2 text-gray-600 lg:hidden"
              >
                <Menu size={24} />
              </button>
              
              {/* Desktop search */}
              <div className="hidden md:block relative">
                <input 
                  type="text" 
                  placeholder="Search schools..." 
                  value={searchTerm}
                  onChange={handleSearch}
                  className="bg-gray-100 text-gray-800 px-4 py-2 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
                <Search size={16} className="absolute left-3 top-3 text-gray-500" />
              </div>
              
              {/* Mobile search toggle */}
              <button 
                onClick={toggleSearch}
                className="text-gray-600 md:hidden"
              >
                <Search size={20} />
              </button>
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-4">
              <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                <Bell size={20} />
                <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
              </button>
              <div className="relative">
                <button 
                  onClick={toggleUserMenu}
                  className="flex items-center space-x-1 md:space-x-2 bg-gray-100 hover:bg-gray-200 px-2 md:px-3 py-2 rounded-lg"
                >
                  <div className="bg-blue-700 h-8 w-8 rounded-full flex items-center justify-center text-white">
                    <User size={16} />
                  </div>
                  <span className="text-gray-700 font-medium hidden sm:inline">Super Admin</span>
                  <ChevronDown size={16} className="text-gray-500" />
                </button>
                
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
                    <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profile</a>
                    <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Settings</a>
                    <div className="border-t border-gray-200"></div>
                    <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center">
                      Logout
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Mobile search - expandable */}
          {isSearchOpen && (
            <div className="px-4 pb-4 md:hidden">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search schools..." 
                  value={searchTerm}
                  onChange={handleSearch}
                  className="bg-gray-100 text-gray-800 px-4 py-2 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                />
                <Search size={16} className="absolute left-3 top-3 text-gray-500" />
              </div>
            </div>
          )}
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <div className="mb-6 md:mb-8">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">Super Admin Dashboard</h1>
            <p className="text-sm md:text-base text-gray-600">Welcome back! Here's an overview of all schools and subscriptions.</p>
          </div>

          {/* Stats Overview - responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            {/* Card 1 */}
            <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm font-medium text-gray-500">Total Schools</p>
                  <p className="text-xl md:text-2xl font-bold text-gray-800 mt-1">
                    {loading ? '...' : dashboardStats.totalSchools}
                  </p>
                </div>
                <div className="bg-blue-100 p-2 md:p-3 rounded-lg">
                  <School size={20} className="text-blue-600" />
                </div>
              </div>
              <div className="mt-3 md:mt-4 flex items-center text-xs md:text-sm">
                <span className="text-green-500 font-medium">+12%</span>
                <span className="text-gray-500 ml-2">from last month</span>
              </div>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm font-medium text-gray-500">Active Subscriptions</p>
                  <p className="text-xl md:text-2xl font-bold text-green-600 mt-1">
                    {loading ? '...' : dashboardStats.activeSubscriptions}
                  </p>
                </div>
                <div className="bg-green-100 p-2 md:p-3 rounded-lg">
                  <TrendingUp size={20} className="text-green-600" />
                </div>
              </div>
              <div className="mt-3 md:mt-4 flex items-center text-xs md:text-sm">
                <span className="text-green-500 font-medium">+{dashboardStats.activeTrend}%</span>
                <span className="text-gray-500 ml-2">from last month</span>
              </div>
            </div>
            
            {/* Card 3 */}
            <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm font-medium text-gray-500">Expired Subscriptions</p>
                  <p className="text-xl md:text-2xl font-bold text-red-500 mt-1">
                    {loading ? '...' : dashboardStats.expiredSubscriptions}
                  </p>
                </div>
                <div className="bg-red-100 p-2 md:p-3 rounded-lg">
                  <Calendar size={20} className="text-red-500" />
                </div>
              </div>
              <div className="mt-3 md:mt-4 flex items-center text-xs md:text-sm">
                <span className="text-red-500 font-medium">+{dashboardStats.expiredTrend}</span>
                <span className="text-gray-500 ml-2">from last week</span>
              </div>
            </div>
            
            {/* Card 4 - Now with Kenyan Shillings */}
            <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm font-medium text-gray-500">Total Revenue</p>
                  <p className="text-xl md:text-2xl font-bold text-gray-800 mt-1">
                    {loading ? '...' : formatCurrency(dashboardStats.totalRevenue)}
                  </p>
                </div>
                <div className="bg-blue-100 p-2 md:p-3 rounded-lg">
                  <FileText size={20} className="text-blue-600" />
                </div>
              </div>
              <div className="mt-3 md:mt-4 flex items-center text-xs md:text-sm">
                <span className="text-green-500 font-medium">+{dashboardStats.revenueTrend}%</span>
                <span className="text-gray-500 ml-2">from last month</span>
              </div>
            </div>
          </div>

          {/* School Management Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4">
                <h2 className="text-lg font-semibold text-gray-800 mb-3 sm:mb-0">School Management</h2>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-sm text-gray-700">
                    <span>Filter</span>
                    <ChevronDown size={16} />
                  </button>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                    Add New School
                  </button>
                </div>
              </div>
              
              {/* Scrollable tabs for mobile */}
              <div className="flex overflow-x-auto border-b border-gray-200 scrollbar-hide">
                <button 
                  className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${activeTab === 'schools' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                  onClick={() => setActiveTab('schools')}
                >
                  All Schools
                </button>
                <button 
                  className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${activeTab === 'active' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                  onClick={() => setActiveTab('active')}
                >
                  Active
                </button>
                <button 
                  className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${activeTab === 'expired' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                  onClick={() => setActiveTab('expired')}
                >
                  Expired
                </button>
              </div>
            </div>
            
            {/* Loading state */}
            {loading ? (
              <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                <p className="mt-4 text-gray-600">Loading schools data...</p>
              </div>
            ) : (
              <>
                {/* Responsive table with horizontal scroll on small screens */}
                <div className="overflow-x-auto">
                  {filteredSchools.length === 0 ? (
                    <div className="text-center py-16">
                      <School size={48} className="mx-auto mb-4 text-gray-400" />
                      <p className="text-gray-600 mb-2">No schools found</p>
                      <p className="text-gray-500 text-sm">
                        {searchTerm ? `No results matching "${searchTerm}"` : "No schools match the selected filter"}
                      </p>
                    </div>
                  ) : (
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-medium">
                        <tr>
                          <th className="px-4 md:px-6 py-3">School Name</th>
                          <th className="px-4 md:px-6 py-3 hidden sm:table-cell">Email</th>
                          <th className="px-4 md:px-6 py-3 hidden md:table-cell">Students</th>
                          <th className="px-4 md:px-6 py-3 hidden lg:table-cell">Last Login</th>
                          <th className="px-4 md:px-6 py-3 hidden sm:table-cell">Plan</th>
                          <th className="px-4 md:px-6 py-3">Status</th>
                          <th className="px-4 md:px-6 py-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentSchools.map((school) => (
                          <tr key={school.id} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="px-4 md:px-6 py-4 font-medium text-gray-800">{school.name}</td>
                            <td className="px-4 md:px-6 py-4 text-gray-600 hidden sm:table-cell">{school.email}</td>
                            <td className="px-4 md:px-6 py-4 text-gray-600 hidden md:table-cell">{school.students}</td>
                            <td className="px-4 md:px-6 py-4 text-gray-600 hidden lg:table-cell">{school.lastLogin}</td>
                            <td className="px-4 md:px-6 py-4 text-gray-600 hidden sm:table-cell">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                school.plan === 'Free' ? 'bg-gray-100 text-gray-800' :
                                school.plan === 'Basic' ? 'bg-blue-100 text-blue-800' :
                                school.plan === 'Standard' ? 'bg-purple-100 text-purple-800' :
                                'bg-indigo-100 text-indigo-800'
                              }`}>
                                {school.plan} {school.plan !== 'Free' && `(${formatCurrency(getPlanPrice(school.plan))})`}
                              </span>
                            </td>
                            <td className="px-4 md:px-6 py-4">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                school.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {school.status}
                              </span>
                            </td>
                            <td className="px-4 md:px-6 py-4">
                              <div className="flex space-x-2">
                                <button 
                                  onClick={() => handleViewSchool(school.id)}  
                                  className="text-blue-500 hover:text-blue-700 p-1 rounded hover:bg-blue-100 transition-colors"
                                  title="View School"
                                >
                                  <Eye size={18} />
                                </button>
                                <button 
                                  onClick={() => handleEditSchool(school.id)}
                                  className="text-yellow-500 hover:text-yellow-700 p-1 rounded hover:bg-yellow-100 transition-colors"
                                  title="Edit School"
                                >
                                  <Edit size={18} />
                                </button>
                                <button 
                                  onClick={() => handleDeleteSchool(school.id)}
                                  className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-100 transition-colors"
                                  title="Delete School"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              
                {/* Responsive pagination */}
                {filteredSchools.length > 0 && (
                  <div className="px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 bg-gray-50 gap-3">
                    <div className="text-xs md:text-sm text-gray-600 w-full sm:w-auto text-center sm:text-left">
                      Showing <span className="font-medium">{indexOfFirstSchool + 1}</span> to <span className="font-medium">{Math.min(indexOfLastSchool, filteredSchools.length)}</span> of <span className="font-medium">{filteredSchools.length}</span> entries
                    </div>
                    <div className="flex space-x-1">
                      <button 
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className={`px-2 md:px-3 py-1 text-xs md:text-sm border rounded-md ${
                          currentPage === 1 
                            ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed' 
                            : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        Previous
                      </button>
                      
                      {/* First page */}
                      {currentPage > 2 && (
                        <button 
                          onClick={() => setCurrentPage(1)}
                          className="px-2 md:px-3 py-1 text-xs md:text-sm bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50"
                        >
                          1
                        </button>
                      )}
                      
                      {/* Ellipsis */}
                      {currentPage > 3 && (
                        <span className="px-2 md:px-3 py-1 text-xs md:text-sm text-gray-500">...</span>
                      )}
                      
                      {/* Previous page */}
                      {currentPage > 1 && (
                        <button 
                          onClick={() => setCurrentPage(currentPage - 1)}
                          className="px-2 md:px-3 py-1 text-xs md:text-sm bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50"
                        >
                          {currentPage - 1}
                        </button>
                      )}
                      
                      {/* Current page */}
                      <button 
                        className="px-2 md:px-3 py-1 text-xs md:text-sm bg-blue-600 border border-blue-600 rounded-md text-white hover:bg-blue-700"
                      >
                        {currentPage}
                      </button>
                      
                      {/* Next page */}
                      {currentPage < totalPages && (
                        <button 
                          onClick={() => setCurrentPage(currentPage + 1)}
                          className="px-2 md:px-3 py-1 text-xs md:text-sm bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50"
                        >
                          {currentPage + 1}
                        </button>
                      )}
                      
                      {/* Ellipsis */}
                      {currentPage < totalPages - 2 && (
                        <span className="px-2 md:px-3 py-1 text-xs md:text-sm text-gray-500">...</span>
                      )}
                      
                      {/* Last page */}
                      {currentPage < totalPages - 1 && (
                        <button 
                          onClick={() => setCurrentPage(totalPages)}
                          className="px-2 md:px-3 py-1 text-xs md:text-sm bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50"
                        >
                          {totalPages}
                        </button>
                      )}
                      
                      <button 
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className={`px-2 md:px-3 py-1 text-xs md:text-sm border rounded-md ${
                          currentPage === totalPages 
                            ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed' 
                            : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
