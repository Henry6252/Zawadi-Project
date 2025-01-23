import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaTrash, FaEdit } from 'react-icons/fa';

const Students = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true); // State to manage sidebar toggle
  const [newStudent, setNewStudent] = useState({
    name: '',
    registrationNumber: '',
    grade: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    parent2Phone: '',
    class_id: '',
  });
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students`);
      console.log('Fetched students:', response.data);
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      console.log('Fetched classes:', response.data);
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    const { name, registrationNumber, grade, parentName, parentEmail, parentPhone, parent2Phone, class_id } = newStudent;

    console.log('New Student Data:', newStudent);

    if (
      name.trim() !== '' &&
      registrationNumber.trim() !== '' &&
      grade.trim() !== '' &&
      parentName.trim() !== '' &&
      parentEmail.trim() !== '' &&
      parentPhone.trim() !== '' &&
      class_id !== '' 
    ) {
      try {
        const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students`, newStudent, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        console.log('Student added successfully:', response.data);
        setStudents([...students, response.data]);
        setNewStudent({
          name: '',
          registrationNumber: '',
          grade: '',
          parentName: '',
          parentEmail: '',
          parentPhone: '',
          parent2Phone: '',
          class_id: '',
        });
        toast.success('Student added successfully', { autoClose: 2000 });
      } catch (error) {
        console.error('Error adding student:', error.response?.data || error.message);
        toast.error('Failed to add student');
      }
    } else {
      toast.error('Please fill in all fields');
    }
  };

  const handleDeleteStudent = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students/${id}`);
      setStudents(students.filter((student) => student.id !== id));
      toast.success('Student deleted successfully', { autoClose: 2000 });
    } catch (error) {
      console.error('Error deleting student:', error);
      toast.error('Failed to delete student');
    }
  };

  const handleUpdateStudent = async (id, updatedStudent) => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students/${id}`, updatedStudent);
      setStudents(students.map((student) => (student.id === id ? response.data : student)));
      toast.success('Student updated successfully', { autoClose: 2000 });
    } catch (error) {
      console.error('Error updating student:', error);
      toast.error('Failed to update student');
    }
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'pl-36' : ''} sm:pl-2 bg-gray-100 lg:pl-36`}>
      <div className="flex-1 p-4">
        <ToastContainer position="top-center" /> 
        <div className="flex flex-col space-y-4">
          <h2 className="text-2xl font-bold">Add Student</h2>
          <form onSubmit={handleAddStudent} className="space-y-4">
            <h5>Student Name</h5>
            <input
              type="text"
              placeholder="Enter student name e.g. John Doe"
              value={newStudent.name}
              onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
            <h4>Registration Number</h4>
            <input
              type="text"
              placeholder=" Student Registration Number e.g. 12345"
              value={newStudent.registrationNumber}
              onChange={(e) => setNewStudent({ ...newStudent, registrationNumber: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
            <h5>Student Grade</h5>
            <input
              type="text"
              placeholder="Student Grade or Class e.g. Grade 1"
              value={newStudent.grade}
              onChange={(e) => setNewStudent({ ...newStudent, grade: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
            <h5>Parent Name</h5>
            <input
              type="text"
              placeholder="Parent Name e.g. Jane Doe"
              value={newStudent.parentName}
              onChange={(e) => setNewStudent({ ...newStudent, parentName: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
            <h5>Parent Email</h5>
            <input
              type="email"
              placeholder="Parent Email e.g. janedoe@example.com"
              value={newStudent.parentEmail}
              onChange={(e) => setNewStudent({ ...newStudent, parentEmail: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
            <h5>Parent/Guardian Phone Number 1 </h5>
            <input
              type="text"
              placeholder="Parent Phone Number e.g. 123-456-7890 (10-2625172653, 653392-625)"
              value={newStudent.parentPhone}
              onChange={(e) => setNewStudent({ ...newStudent, parentPhone: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
            <h5>Parent/Guardian Phone Number 2 (Optional) </h5>
            <input
              type="text"
              placeholder="Parent/Guardian Phone Number e.g. 123-456-7890 (10-2625172653, 653392-625)"
              value={newStudent.parent2Phone}
              onChange={(e) => setNewStudent({ ...newStudent, parent2Phone: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
            <h5>Select the Class/Grade</h5>
            <select
              value={newStudent.class_id}
              onChange={(e) => setNewStudent({ ...newStudent, class_id: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            >
              <option value="" disabled>
                Select class
              </option>
              {classes.map((classItem) => (
                <option key={classItem.id} value={classItem.id}>
                  {classItem.grade}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full p-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700"
            >
              Add Student
            </button>
          </form>
          <ul>
            {students.map((student) => (
              <li key={student.id} className="p-4 mb-4 border border-gray-300 rounded-lg">
                <div className="flex flex-col space-y-2">
                  <div><strong>Name:</strong> {student.name}</div>
                  <div><strong>Registration Number:</strong> {student.registrationNumber}</div>
                  <div><strong>Grade:</strong> {student.grade}</div>
                  <div><strong>Parent/Guardian Name:</strong> {student.parentName}</div>
                  <div><strong>Parent/Guardian Email:</strong> {student.parentEmail}</div>
                  <div><strong>Parent/Guardian Phone:</strong> {student.parentPhone}</div>
                  <div><strong>Parent/Guardian Phone 2:</strong> {student.parent2Phone}</div>
                  <div className="flex space-x-4 mt-4">
                    <button
                      onClick={() => handleDeleteStudent(student.id)}
                      className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      <FaTrash />
                    </button>
                    <button
                      onClick={() => handleUpdateStudent(student.id, { ...student, name: 'Updated Name' })}
                      className="p-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                    >
                      <FaEdit />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Students;
