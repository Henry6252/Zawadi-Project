import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BsGraphUp, BsCalendar } from 'react-icons/bs';
import {
  FaBookOpen,
  FaClipboardList,
  FaBullhorn,
  FaUserCheck,
  FaTasks,
} from 'react-icons/fa';
import { MdOutlineAssessment, MdMenu, MdClose } from 'react-icons/md';
import bg1 from '../../assets/bg1.png';

const TeacherSidebar = () => {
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
          {isSidebarOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Sidebar */}
      <div
  className={`fixed top-0 left-0 h-screen bg-white shadow-md z-10 transform transition-transform ${
    isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
  } lg:translate-x-0 lg:w-64`}
>
  {/* Logo Section */}
  <div className="flex justify-center items-center py-1">
    <img src={bg1} alt="Logo" className="w-40 h-auto" />
  </div>

  {/* Scrollable Menu Items */}
  <ul className="space-y-2 overflow-y-auto h-full px-4">
    {/* Menu Items */}
    <li className="group">
      <Link
        to="/teacher/dashboard"
        className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
          location.pathname === '/teacher/dashboard' ? 'text-blue-500' : 'text-gray-700'
        }`}
      >
        <BsGraphUp className="mr-3 group-hover:text-blue-500" />
        Dashboard
      </Link>
    </li>

          <li className="group">
            <Link
              to="/teacher/lesson-plans"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/teacher/lesson-plans' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBookOpen className="mr-3 group-hover:text-blue-500" />
              Lesson Plans
            </Link>
          </li>
          <li className="group">
            <Link
              to="/teacher/reporting-time"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/teacher/reporting-time' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaClipboardList className="mr-3 group-hover:text-blue-500" />
              Teacher Reporting Time
            </Link>
          </li>
          <li className="group">
            <Link
              to="/teacher/enter-assessments-marks"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/teacher/enter-assessments-marks' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <MdOutlineAssessment className="mr-3 group-hover:text-blue-500" />
              Enter Assessments Marks
            </Link>
          </li>
          <li className="group">
            <Link
              to="/teacher/attendance"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/teacher/attendance' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaUserCheck className="mr-3 group-hover:text-blue-500" />
              Student Attendance
            </Link>
          </li>
          <li className="group">
            <Link
              to="/teacher/assignments"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/teacher/assignments' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaTasks className="mr-3 group-hover:text-blue-500" />
              Assignments
            </Link>
          </li>
          <li className="group">
            <Link
              to="/teacher/announcement"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/teacher/announcement' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
    <FaBullhorn className="mr-3 group-hover:text-blue-500" />
    Parent Communication
            </Link>
          </li>


          <li className="group">
  <Link
    to="/teacher/performance-tracking"
    className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
      location.pathname === '/teacher/performance-tracking' ? 'text-blue-500' : 'text-gray-700'
    }`}
  >
    <FaTasks className="mr-3 group-hover:text-blue-500" />
    Performance Tracking
  </Link>
</li>
<li className="group">
  <Link
    to="/teacher/gradebook"
    className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
      location.pathname === '/teacher/gradebook' ? 'text-blue-500' : 'text-gray-700'
    }`}
  >
    <MdOutlineAssessment className="mr-3 group-hover:text-blue-500" />
    Gradebook
  </Link>
</li>
<li className="group">
  <Link
    to="/teacher/resource-center"
    className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
      location.pathname === '/teacher/resource-center' ? 'text-blue-500' : 'text-gray-700'
    }`}
  >
    <FaBookOpen className="mr-3 group-hover:text-blue-500" />
    Resource Center
  </Link>
</li>


          <li className="group">
            <Link
              to="/teacher/settings"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/teacher/settings' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <BsCalendar className="mr-3 group-hover:text-blue-500" />
              Settings
            </Link>
          </li>


        </ul>

      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-5 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
};

export default TeacherSidebar;
