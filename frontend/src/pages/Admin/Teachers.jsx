import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify'; // Import React Toastify
import 'react-toastify/dist/ReactToastify.css'; // Toastify Styles

const Teachers = () => {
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

  // Fetch teachers data when the component mounts
  useEffect(() => {
    fetchTeachers();
  }, []);

  // Function to fetch teachers from the backend
  const fetchTeachers = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
      setTeachers(response.data.teachers || []);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };

  // Function to handle adding a new teacher
  const handleAddTeacher = async (e) => {
    e.preventDefault();
    if (newTeacher.name.trim() !== '' && newTeacher.email.trim() !== '' && newTeacher.subject.trim() !== '' && newTeacher.qualification.trim() !== '' && newTeacher.experience.trim() !== '' && newTeacher.performance.trim() !== '') {
      try {
        const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`, newTeacher);
        const createdTeacher = response.data.teacher;
        setTeachers([...teachers, createdTeacher]); // Update the state to include the newly added teacher
        setNewTeacher({ name: '', email: '', subject: '', qualification: '', experience: '', performance: '' });
        toast.success('Teacher Added successfully!');
      } catch (error) {
        console.error('Error adding teacher:', error);
        toast.error('Error adding Teacher');
      }
    }
  };

  return (
    <div className="p-8 bg-gray-100 lg:pl-36">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8"> Add a Teacher</h1>

        {/* Add Teacher Form */}
        <form onSubmit={handleAddTeacher} className="space-y-6">
          {/* Teacher Name */}
          <div className="space-y-2">
            <h5 className="text-lg font-semibold">Teacher's Name</h5>
            <input
              type="text"
              placeholder="e.g. John Doe"
              value={newTeacher.name}
              onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
              className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Teacher Email */}
          <div className="space-y-2">
            <h5 className="text-lg font-semibold">Teacher's Email</h5>
            <input
              type="email"
              placeholder="e.g. johndoe@example.com"
              value={newTeacher.email}
              onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
              className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="space-y-2">
            <h5 className="text-lg font-semibold">Teacher's Phone Number</h5>
            <input
              type="text"
              placeholder="e.g.12345678"
              value={newTeacher.phone}
              onChange={(e) => setNewTeacher({ ...newTeacher, phone: e.target.value })}
              className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="space-y-2">
            <h5 className="text-lg font-semibold">Teacher's Address</h5>
            <input
              type="text"
              placeholder="e.g. UpperHill, Nairobi"
              value={newTeacher.address}
              onChange={(e) => setNewTeacher({ ...newTeacher, address: e.target.value })}
              className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Teacher Subject */}
          <div className="space-y-2">
            <h5 className="text-lg font-semibold">Teacher's Subject</h5>
            <input
              type="text"
              placeholder="e.g. Mathematics"
              value={newTeacher.subject}
              onChange={(e) => setNewTeacher({ ...newTeacher, subject: e.target.value })}
              className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Teacher Qualification */}
          <div className="space-y-2">
            <h5 className="text-lg font-semibold">Teacher's Qualification</h5>
            <input
              type="text"
              placeholder="e.g. B.Ed"
              value={newTeacher.qualification}
              onChange={(e) => setNewTeacher({ ...newTeacher, qualification: e.target.value })}
              className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Teacher Experience */}
          <div className="space-y-2">
            <h5 className="text-lg font-semibold">Teacher's Experience</h5>
            <input
              type="text"
              placeholder="e.g. 5 years"
              value={newTeacher.experience}
              onChange={(e) => setNewTeacher({ ...newTeacher, experience: e.target.value })}
              className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Teacher Performance */}
          <div className="space-y-2">
            <h5 className="text-lg font-semibold">Teacher's Performance Ranking</h5>
            <input
              type="text"
              placeholder="e.g. Excellent"
              value={newTeacher.performance}
              onChange={(e) => setNewTeacher({ ...newTeacher, performance: e.target.value })}
              className="w-full p-4 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-600 transition duration-300"
          >
            Add Teacher
          </button>
        </form>

        {/* Teachers Table */}
        <div className="mt-10">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Phone</th>
                <th className="p-4 text-left">Adress</th>
                <th className="p-4 text-left">Subject</th>
                <th className="p-4 text-left">Qualification</th>
                <th className="p-4 text-left">Experience</th>
                <th className="p-4 text-left">Performance</th>
              </tr>
            </thead>
            <tbody>
              {teachers.length > 0 ? (
                teachers.map((teacher, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-4">{teacher.name}</td>
                    <td className="p-4">{teacher.email}</td>
                    <td className="p-4">{teacher.phone}</td>
                    <td className="p-4">{teacher.address}</td>
                    <td className="p-4">{teacher.subject}</td>
                    <td className="p-4">{teacher.qualification}</td>
                    <td className="p-4">{teacher.experience}</td>
                    <td className="p-4">{teacher.performance}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-4 text-center">No teachers found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Teachers;
