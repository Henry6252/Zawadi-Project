import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const Announcement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [message, setMessage] = useState('');
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    fetchAnnouncements();
    fetchClasses();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`);
      setAnnouncements(response.data);
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const fetchStudents = async (classId) => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students-by-class`, {
        params: { class_id: classId },
      });
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleAnnouncementSubmit = async () => {
    if (!selectedClass || !selectedStudent || !message) {
      toast.error('Please fill out all fields.');
      return;
    }

    try {
      const newAnnouncement = {
        class_id: selectedClass,
        student_id: selectedStudent,
        announcement: message,
      };
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`, newAnnouncement);
      toast.success('Announcement submitted successfully.');
      setShowForm(false); // Close the form after submission
    } catch (error) {
      console.error('Error submitting announcement:', error);
      toast.error('Error submitting announcement.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:pl-32">
      <ToastContainer position="top-center" />

      {/* Calendar Section */}
      <div className="p-6">
        <div className="bg-white p-4 rounded-lg shadow-md max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-center">Event Calendar</h2>
          <Calendar
            onChange={(newDate) => setDate(newDate)}
            value={date}
            className="react-calendar w-full"
          />
          <ul className="mt-4 space-y-2">
            <li className="bg-blue-100 p-2 rounded">Meeting with the Principal - 10:00 AM</li>
            <li className="bg-blue-100 p-2 rounded">Parent-Teacher Conference - 2:00 PM</li>
            <li className="bg-blue-100 p-2 rounded">Sports Day - 9:00 AM</li>
          </ul>
        </div>
      </div>

      {/* Announcements Section */}
      <div className="flex-grow p-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-6">Announcements</h2>

          <div className="mb-6">
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
            >
              Write Announcement
            </button>
          </div>

          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="bg-white p-4 rounded-lg shadow-md">
                <div className="font-bold text-xl">{announcement.announcement}</div>
                <div className="text-sm text-gray-600">Section: {announcement.section}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Announcement Form Overlay */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
            >
              X
            </button>

            <h3 className="text-2xl font-semibold mb-4">Write Announcement</h3>

            <div className="mb-4">
              <label className="block text-gray-700">Select Class:</label>
              <select
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  fetchStudents(e.target.value);
                }}
                value={selectedClass}
                className="w-full p-2 mt-2 border border-gray-300 rounded-md"
              >
                <option value="">--Select Class--</option>
                {classes.map((classItem) => (
                  <option key={classItem.id} value={classItem.id}>
                    {classItem.grade}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700">Select Student:</label>
              <select
                onChange={(e) => setSelectedStudent(e.target.value)}
                value={selectedStudent}
                className="w-full p-2 mt-2 border border-gray-300 rounded-md"
              >
                <option value="">--Select Student--</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700">Message:</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2 mt-2 border border-gray-300 rounded-md"
                rows="4"
              ></textarea>
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={handleAnnouncementSubmit}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
              >
                Submit
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Announcement;