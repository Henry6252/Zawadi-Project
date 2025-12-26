import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BsGraphUp, BsCalendar, BsGear, BsQuestionCircle } from 'react-icons/bs';
import {
  FaBookOpen,
  FaClipboardList,
  FaBullhorn,
  FaUserCheck,
  FaTasks,
  FaChartLine,
  FaBook,
  FaWhatsapp,
  FaEnvelope,
  FaHeadset,
  FaClipboardCheck,
} from 'react-icons/fa';
import { MdOutlineAssessment, MdMenu, MdClose, MdHelp } from 'react-icons/md';
import bg1 from '../../assets/bg1.png';

const TeacherSidebar = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Navigation menu items grouped by category
  const navigationItems = [
    {
      category: "Main",
      items: [
        { path: '/teacher/dashboard', icon: <BsGraphUp />, label: 'Dashboard' },
        { path: '/teacher/lesson-plans', icon: <FaBookOpen />, label: 'Lesson Plans' },
        { path: '/teacher/reporting-time', icon: <FaClipboardList />, label: 'Teacher Reporting Time' },
        { path: '/teacher/curriculum-planning', icon: <FaClipboardCheck />, label: 'Curriculum Planning' },  // New
      ]
    },
    {
      category: "Student Management",
      items: [
        { path: '/teacher/enter-marks', icon: <FaClipboardCheck />, label: 'Enter Assessments' },
        { path: '/teacher/attendance', icon: <FaUserCheck />, label: 'Student Attendance' },
        { path: '/teacher/assignments', icon: <FaTasks />, label: 'Assignments' },
        { path: '/teacher/performance-tracking', icon: <FaChartLine />, label: 'Performance Tracking' },
        { path: '/teacher/gradebook', icon: <MdOutlineAssessment />, label: 'Gradebook' },
        { path: '/teacher/competency-tracking', icon: <FaChartLine />, label: 'Competency Tracking' },  // New
      ]
    },
    {
      category: "Resources & Communication",
      items: [
        { path: '/teacher/announcement', icon: <FaBullhorn />, label: 'Parent Communication' },
        { path: '/teacher/resource-center', icon: <FaBook />, label: 'Resource Center' },
        { path: '/teacher/evidence-upload', icon: <FaBookOpen />, label: 'Upload Evidence' },  // New
      ]
    },
    {
      category: "Reports & Analytics",
      items: [
        { path: '/teacher/learner-reports', icon: <FaClipboardList />, label: 'Learner Reports' },  // New
        { path: '/teacher/progress-reports', icon: <FaChartLine />, label: 'Progress Reports' },  // New
      ]
    },
    {
      category: "Account",
      items: [
        { path: '/teacher/settings', icon: <BsGear />, label: 'Settings' },
      ]
    },
    {
      category: "Support & Help",
      items: [
        { path: '/contact-us', icon: <FaHeadset />, label: 'Contact Support' },
      ]
    }
  ];

  return (
    <>
      {/* Hamburger Menu */}
      <div className="lg:hidden fixed top-4 left-4 z-30">
        <button
          onClick={toggleSidebar}
          className="text-2xl p-2 bg-blue-500 text-white rounded-full shadow-lg"
          aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
        >
          {isSidebarOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-white shadow-xl z-20 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:w-64 flex flex-col`}
      >
        {/* Logo Section */}
        <div className="flex justify-center items-center py-3 border-b border-gray-200">
          <img src={bg1} alt="Logo" className="w-40 h-auto" />
        </div>

        {/* Scrollable Menu Items */}
        <div className="flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          {navigationItems.map((group, groupIndex) => (
            <div key={groupIndex} className="mb-4">
              <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-4 mb-2">
                {group.category}
              </h3>
              <ul className="space-y-1">
                {group.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="group px-2">
                    <Link
                      to={item.path}
                      className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                        location.pathname === item.path 
                          ? 'bg-blue-100 text-blue-600' 
                          : 'text-gray-700 hover:bg-blue-50 hover:text-blue-500'
                      }`}
                    >
                      <span className={`mr-3 text-lg ${
                        location.pathname === item.path ? 'text-blue-500' : 'text-gray-500 group-hover:text-blue-500'
                      }`}>
                        {item.icon}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Version Information */}
          <div className="px-4 py-2 text-xs text-gray-400 mt-auto mb-4">
            Version 1.0.0
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
          onClick={toggleSidebar}
          aria-hidden="true"
        ></div>
      )}
    </>
  );
};

export default TeacherSidebar;
