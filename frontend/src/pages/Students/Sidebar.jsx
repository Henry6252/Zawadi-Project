import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaTasks,
  FaCommentAlt,
  FaClipboard,
  FaBook,
  FaCalendarAlt,
  FaBullhorn,
  FaCog,
} from 'react-icons/fa';
import bg1 from '../../assets/bg1.png';

const StudentSidebar = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <>
      {/* Hamburger Menu */}
      <div className="lg:hidden fixed top-4 left-4 z-20">
        <button
          onClick={toggleSidebar}
          className="text-2xl p-2 bg-blue-500 text-white rounded-full shadow-lg"
        >
          {isSidebarOpen ? '×' : '≡'}
        </button>
      </div>

      {/* Sidebar */}
      
      <div
  className={`fixed top-0 left-0 h-full bg-white shadow-md z-10 transform transition-transform ${
    isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
  } lg:translate-x-0 lg:w-64`}
>
  {/* Sidebar content container */}
  <div className="h-full overflow-y-auto">
    <div className="flex justify-center items-center py-6">
      <img src={bg1} alt="Logo" className="w-40 h-auto" />
    </div>
    <ul className="space-y-2">
      {/* Your navigation items */}
      <li className="group">
        <Link
          to="/student/dashboard"
          className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
            location.pathname === '/student/dashboard' ? 'text-blue-500' : 'text-gray-700'
          }`}
        >
          <FaTachometerAlt className="mr-3 group-hover:text-blue-500" />
          Dashboard
        </Link>
      </li>
          <li className="group">
            <Link
              to="/student/assignments"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/assignments' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaTasks className="mr-3 group-hover:text-blue-500" />
              Assignments
            </Link>
          </li>
          <li className="group">
            <Link
              to="/student/feedback"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/feedback' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaCommentAlt className="mr-3 group-hover:text-blue-500" />
              Feedback
            </Link>
          </li>
          <li className="group">
            <Link
              to="/student/grades"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/grades' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaClipboard className="mr-3 group-hover:text-blue-500" />
              Grades
            </Link>
          </li>




          <li className="group">
            <Link
              to="/student/student-grades" 
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/student-grades' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaClipboard className="mr-3 group-hover:text-blue-500" />
              Student Marks
            </Link>
          </li>






          <li className="group">
            <Link
              to="/student/learning-materials"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/learning-materials' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBook className="mr-3 group-hover:text-blue-500" />
              Learning Materials
            </Link>
          </li>


          <li className="group">
            <Link
              to="/student/assessments-results" 
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/assessments-results' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBook className="mr-3 group-hover:text-blue-500" />
              Assessments Results
            </Link>
          </li>




          <li className="group">
            <Link
              to="/student/attendance"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/attendance' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaCalendarAlt className="mr-3 group-hover:text-blue-500" />
              Attendance
            </Link>
          </li>
          <li className="group">
            <Link
              to="/student/student-gradebook"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === 'student/student-gradebook' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBullhorn className="mr-3 group-hover:text-blue-500" />
              Grade Book
            </Link>
          </li>
          <li className="group">
            <Link
              to="/student/communication"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/communication' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBullhorn className="mr-3 group-hover:text-blue-500" />
              Announcements
            </Link>
          </li>
          <li className="group">
            <Link
              to="/student/student-performance-tracking"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/student-performance-tracking' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBullhorn className="mr-3 group-hover:text-blue-500" />
              Performance Tracking
            </Link>
          </li>

          <li className="group">
            <Link
              to="/student/settings"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/student/settings' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaCog className="mr-3 group-hover:text-blue-500" />
              Profile
            </Link>
          </li>
        </ul>
      </div>
      </div>

      {/* Overlay for Small Screens */}
      {isSidebarOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black opacity-50 z-5 lg:hidden"
        />
      )}
    </>
  );
};

export default StudentSidebar;
