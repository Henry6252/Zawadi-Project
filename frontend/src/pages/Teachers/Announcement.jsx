import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import TeacherSidebar from './Sidebar';
import { FaCalendarAlt, FaBullhorn, FaUserGraduate, FaClipboardList, FaChalkboardTeacher, FaEnvelope, FaTimes, FaExclamationTriangle } from 'react-icons/fa';

const Announcement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [message, setMessage] = useState('');
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAnnouncements();
    fetchClasses();
  }, []);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`);
      setAnnouncements(response.data);
    } catch (error) {
      console.error('Error fetching announcements:', error);
    } finally {
      setLoading(false);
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
      toast.error('Please fill out all fields', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
      return;
    }

    setSubmitting(true);
    try {
      const newAnnouncement = {
        class_id: selectedClass,
        student_id: selectedStudent,
        announcement: message,
      };
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`, newAnnouncement);
      toast.success('Announcement submitted successfully', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
      setShowForm(false); // Close the form after submission
      fetchAnnouncements(); // Refresh the announcement list
      resetForm();
    } catch (error) {
      console.error('Error submitting announcement:', error);
      toast.error('Error submitting announcement', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSelectedClass('');
    setSelectedStudent('');
    setMessage('');
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">
      <TeacherSidebar />
      <div className="flex-1 p-4 sm:p-6 lg:pl-36">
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
        
        {/* Add custom styles for responsive toast */}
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
          
          /* Custom styling for Calendar */
          .react-calendar {
            width: 100%;
            max-width: 100%;
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 0.5rem;
            font-family: inherit;
            line-height: 1.5;
          }
          
          .react-calendar__tile--active {
            background: #3b82f6;
            color: white;
          }
          
          .react-calendar__tile--now {
            background: #dbeafe;
          }
          
          .react-calendar__navigation button:enabled:hover,
          .react-calendar__navigation button:enabled:focus {
            background-color: #e5e7eb;
          }
          
          .react-calendar__tile:enabled:hover,
          .react-calendar__tile:enabled:focus {
            background-color: #e5e7eb;
          }
        `}</style>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">School Announcements</h1>
            <p className="text-gray-600 mt-1">Manage and view school announcements and events</p>
          </div>
        
          {/* Calendar Section */}
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaCalendarAlt className="mr-2 text-blue-600" />
              Event Calendar
            </h2>
            
            <Calendar
              onChange={(newDate) => setDate(newDate)}
              value={date}
              className="react-calendar w-full mb-4"
            />
            
            <h3 className="font-medium text-gray-700 mb-2 mt-4">Events for {date.toDateString()}</h3>
            <ul className="space-y-2">
              <li className="bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-center">
                <div className="h-2 w-2 rounded-full bg-blue-500 mr-2"></div>
                Meeting with the Principal - 10:00 AM
              </li>
              <li className="bg-green-50 p-3 rounded-lg border border-green-100 flex items-center">
                <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                Parent-Teacher Conference - 2:00 PM
              </li>
              <li className="bg-amber-50 p-3 rounded-lg border border-amber-100 flex items-center">
                <div className="h-2 w-2 rounded-full bg-amber-500 mr-2"></div>
                Sports Day - 9:00 AM
              </li>
            </ul>
          </div>

          {/* Announcements Section */}
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4 sm:mb-0">
                <FaBullhorn className="mr-2 text-blue-600" />
                Announcements
              </h2>
              
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                <FaEnvelope className="mr-2" /> Write Announcement
              </button>
            </div>

            {loading ? (
              <div className="text-center py-10">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                <p className="mt-3 text-gray-600">Loading announcements...</p>
              </div>
            ) : announcements.length > 0 ? (
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
                    <div className="font-medium text-lg text-gray-800 mb-2">{announcement.announcement}</div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FaChalkboardTeacher className="mr-1" />
                      <span className="mr-3">Section: {announcement.section}</span>
                      
                      <FaUserGraduate className="mr-1" />
                      <span>Student: {announcement.student_name || 'All students'}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <div className="text-gray-400 text-4xl mb-3">
                  <FaBullhorn className="mx-auto" />
                </div>
                <p className="text-gray-600 mb-2">No announcements available</p>
                <p className="text-gray-500 text-sm">
                  Create a new announcement by clicking the "Write Announcement" button
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Announcement Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-xl relative overflow-hidden">
            <div className="p-5 bg-blue-600 text-white">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">Write Announcement</h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-white hover:text-gray-200 focus:outline-none transition-colors"
                >
                  <FaTimes size={20} />
                </button>
              </div>
            </div>

            {/* Development Notice Banner */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <FaExclamationTriangle className="h-5 w-5 text-amber-500" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-amber-700">
                    <strong>Feature in Development:</strong> This announcement feature is not yet fully developed. You can continue to test it or close this dialog by clicking the "X" button or "Cancel" button below.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaClipboardList className="inline mr-2" />
                  Select Class<span className="text-red-500">*</span>
                </label>
                <select
                  onChange={(e) => {
                    setSelectedClass(e.target.value);
                    if (e.target.value) {
                      fetchStudents(e.target.value);
                    } else {
                      setStudents([]);
                    }
                  }}
                  value={selectedClass}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaUserGraduate className="inline mr-2" />
                  Select Student<span className="text-red-500">*</span>
                </label>
                <select
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  value={selectedStudent}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                  disabled={!selectedClass}
                >
                  <option value="">--Select Student--</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaBullhorn className="inline mr-2" />
                  Message<span className="text-red-500">*</span>
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  rows="5"
                  placeholder="Enter announcement message here..."
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowForm(false)}
                  className="order-2 sm:order-1 p-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAnnouncementSubmit}
                  disabled={submitting}
                  className={`order-1 sm:order-2 p-3 rounded-lg text-white font-medium flex items-center justify-center ${
                    submitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                  } transition-colors`}
                >
                  {submitting ? (
                    <>
                      <div className="inline-block animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    'Submit Announcement'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Announcement;