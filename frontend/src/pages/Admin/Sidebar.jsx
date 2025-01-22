import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BsGraphUp, BsBook } from 'react-icons/bs';
import { FaUserPlus, FaUserTie, FaBookOpen, FaBullhorn } from 'react-icons/fa';
import { MdSettings, MdMenu, MdClose } from 'react-icons/md';
import bg1 from '../../assets/bg1.png';

const AdminSidebar = () => {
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
        className={`fixed top-0 left-0 h-full bg-white shadow-md z-10 transform transition-transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:w-64`}
      >
        <div className="flex justify-center items-center py-6">
          <img src={bg1} alt="Logo" className="w-40 h-auto" />
        </div>
        <ul className="space-y-2">
          <li className="group">
            <Link
              to="/admin/dashboard"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/admin/dashboard' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <BsGraphUp className="mr-3 group-hover:text-blue-500" />
              Dashboard
            </Link>
          </li>
          <li className="group">
            <Link
              to="/admin/classes"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/admin/classes' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <BsBook className="mr-3 group-hover:text-blue-500" />
              Add Classes
            </Link>
          </li>
          <li className="group">
            <Link
              to="/admin/students"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/admin/students' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaUserPlus className="mr-3 group-hover:text-blue-500" />
              Add Students
            </Link>
          </li>
          <li className="group">
            <Link
              to="/admin/teachers"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/admin/teachers' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaUserTie className="mr-3 group-hover:text-blue-500" />
              Add Teachers
            </Link>
          </li>
          <li className="group">
            <Link
              to="/admin/teacher-attendance"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/admin/teachers-attendance' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBookOpen className="mr-3 group-hover:text-blue-500" />
              Teacher's Attendance Time
            </Link>
          </li>
          <li className="group">
            <Link
              to="/admin/curriculum-management"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/admin/curriculum-management' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBookOpen className="mr-3 group-hover:text-blue-500" />
              Curriculum Management
            </Link>
          </li>
          <li className="group">
            <Link
              to="/admin/communication"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/admin/communication' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <FaBullhorn className="mr-3 group-hover:text-blue-500" />
              Notifications
            </Link>
          </li>
          <li className="group">
            <Link
              to="/admin/settings"
              className={`flex items-center px-4 py-2 text-lg font-medium transition-transform transform group-hover:scale-105 group-hover:bg-blue-50 ${
                location.pathname === '/admin/settings' ? 'text-blue-500' : 'text-gray-700'
              }`}
            >
              <MdSettings className="mr-3 group-hover:text-blue-500" />
              Settings
            </Link>
          </li>
        </ul>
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

export default AdminSidebar;
