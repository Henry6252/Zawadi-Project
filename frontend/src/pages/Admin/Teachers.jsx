import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Teachers = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [newTeacher, setNewTeacher] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    subject: '',
    qualification: '',
    experience: '',
    performance: '',
  });
  const [teachers, setTeachers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch teachers data when the component mounts
  useEffect(() => {
    fetchTeachers();
  }, []);

  // Function to fetch teachers from the backend
  const fetchTeachers = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
      setTeachers(response.data.teachers || []);
    } catch (error) {
      console.error('Error fetching teachers:', error);
      toast.error('Failed to load teacher data');
    } finally {
      setIsLoading(false);
    }
  };

  // Function to handle adding a new teacher
  const handleAddTeacher = async (e) => {
    e.preventDefault();
    
    // Validation check
    const requiredFields = ['name', 'email', 'subject', 'qualification', 'experience', 'performance'];
    const missingFields = requiredFields.filter(field => !newTeacher[field].trim());
    
    if (missingFields.length > 0) {
      toast.warning(`Please complete all required fields: ${missingFields.join(', ')}`);
      return;
    }
    
    try {
      setIsLoading(true);
      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`, newTeacher);
      const createdTeacher = response.data.teacher;
      setTeachers([...teachers, createdTeacher]); 
      setNewTeacher({ 
        name: '', 
        email: '', 
        phone: '', 
        address: '', 
        subject: '', 
        qualification: '', 
        experience: '', 
        performance: '' 
      });
      toast.success('Teacher added successfully!');
    } catch (error) {
      console.error('Error adding teacher:', error);
      toast.error('Error adding teacher');
    } finally {
      setIsLoading(false);
    }
  };

  // Reusable input field component
  const InputField = ({ label, type = "text", placeholder, value, onChange, name, required = false }) => (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        id={name}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange({ ...newTeacher, [name]: e.target.value })}
        className="w-full p-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
      />
    </div>
  );

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Teachers Management</h1>
          <p className="text-gray-600 mt-1">Add and manage teacher information</p>
        </div>
        
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-500 px-4 sm:px-6 py-4">
            <h1 className="text-xl sm:text-2xl font-bold text-white">Teachers</h1>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 p-4 sm:p-6">
            {/* Add Teacher Form */}
            <div className="lg:col-span-1 bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 sm:p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6z"></path>
                  </svg>
                  Add New Teacher
                </h2>
                
                <form onSubmit={handleAddTeacher} className="space-y-4">
                  <InputField 
                    label="Full Name" 
                    placeholder="e.g. John Doe" 
                    value={newTeacher.name} 
                    onChange={setNewTeacher} 
                    name="name"
                    required
                  />
                  
                  <InputField 
                    label="Email Address" 
                    type="email" 
                    placeholder="e.g. johndoe@example.com" 
                    value={newTeacher.email} 
                    onChange={setNewTeacher} 
                    name="email"
                    required
                  />
                  
                  <InputField 
                    label="Phone Number" 
                    placeholder="e.g. 12345678" 
                    value={newTeacher.phone} 
                    onChange={setNewTeacher} 
                    name="phone"
                  />
                  
                  <InputField 
                    label="Address" 
                    placeholder="e.g. UpperHill, Nairobi" 
                    value={newTeacher.address} 
                    onChange={setNewTeacher} 
                    name="address"
                  />
                  
                  <InputField 
                    label="Subject" 
                    placeholder="e.g. Mathematics" 
                    value={newTeacher.subject} 
                    onChange={setNewTeacher} 
                    name="subject"
                    required
                  />
                  
                  <InputField 
                    label="Qualification" 
                    placeholder="e.g. B.Ed" 
                    value={newTeacher.qualification} 
                    onChange={setNewTeacher} 
                    name="qualification"
                    required
                  />
                  
                  <InputField 
                    label="Experience" 
                    placeholder="e.g. 5 years" 
                    value={newTeacher.experience} 
                    onChange={setNewTeacher} 
                    name="experience"
                    required
                  />
                  
                  <InputField 
                    label="Performance Ranking" 
                    placeholder="e.g. Excellent" 
                    value={newTeacher.performance} 
                    onChange={setNewTeacher} 
                    name="performance"
                    required
                  />
                  
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full mt-4 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                  >
                    {isLoading ? 'Processing...' : 'Add Teacher'}
                  </button>
                </form>
              </div>
            </div>
            
            {/* Teachers Table */}
            <div className="lg:col-span-2">
              <div className="bg-white overflow-hidden border border-gray-200 rounded-lg shadow-sm">
                <div className="px-4 sm:px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
                    </svg>
                    Teacher Directory
                  </h2>
                </div>
                
                <div className="overflow-x-auto">
                  {isLoading ? (
                    <div className="flex justify-center items-center p-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
                    </div>
                  ) : (
                    <div className="w-full overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Phone</th>
                            <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Address</th>
                            <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Subject</th>
                            <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Qualification</th>
                            <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Experience</th>
                            <th scope="col" className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {teachers.length > 0 ? (
                            teachers.map((teacher, index) => (
                              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{teacher.name}</td>
                                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{teacher.email}</td>
                                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">{teacher.phone}</td>
                                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">{teacher.address}</td>
                                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">{teacher.subject}</td>
                                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden lg:table-cell">{teacher.qualification}</td>
                                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">{teacher.experience}</td>
                                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                    ${teacher.performance.toLowerCase().includes('excellent') ? 'bg-green-100 text-green-800' : 
                                    teacher.performance.toLowerCase().includes('good') ? 'bg-blue-100 text-blue-800' : 
                                    teacher.performance.toLowerCase().includes('average') ? 'bg-yellow-100 text-yellow-800' : 
                                    'bg-gray-100 text-gray-800'}`}>
                                    {teacher.performance}
                                  </span>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan="8" className="px-4 sm:px-6 py-12 text-center text-sm text-gray-500">
                                <div className="flex flex-col items-center justify-center">
                                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                                  </svg>
                                  <p className="mt-2 text-lg font-medium">No teachers found</p>
                                  <p className="text-sm text-gray-400">Add a new teacher to get started</p>
                                </div>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teachers;