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
  FaChartLine,
  FaGraduationCap,
  FaFileAlt,
  FaHeadset
} from 'react-icons/fa';
import { MdClose, MdMenu } from 'react-icons/md';
import bg1 from '../../assets/bg1.png';

const StudentSidebar = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Navigation menu items grouped by category
  const navigationItems = [
    {
      category: "Main",
      items: [
        { path: '/student/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
      ]
    },
    {
      category: "Academic",
      items: [
        { path: '/student/assignments', icon: <FaTasks />, label: 'Assignments' },
        { path: '/student/learning-materials', icon: <FaBook />, label: 'Learning Materials' },
        { path: '/student/attendance', icon: <FaCalendarAlt />, label: 'Attendance' },
      ]
    },
    {
      category: "Performance",
      items: [
        { path: '/student/assessments-results', icon: <FaFileAlt />, label: 'Assessments Results' },
        { path: '/student/student-gradebook', icon: <FaBook />, label: 'Grade Book' },
        { path: '/student/student-performance-tracking', icon: <FaChartLine />, label: 'Performance Tracking' },
      ]
    },
    {
      category: "Communication",
      items: [
        { path: '/student/feedback', icon: <FaCommentAlt />, label: 'Feedback' },
        { path: '/student/communication', icon: <FaBullhorn />, label: 'Announcements' },
      ]
    },
    {
      category: "Account",
      items: [
        { path: '/student/settings', icon: <FaCog />, label: 'Profile' },
      ]
    },
    {
      category: "Support & Help",
      items: [
        { path: '/contact-us', icon: <FaHeadset />, label: 'Contact Support' },
      ]
    },
    // Newly Added Sections for Parents/Students
    {
      category: "Progress & Skills",
      items: [
        { path: '/student/competency-skills', icon: <FaGraduationCap />, label: 'Competency & Skills Progress' },
        { path: '/student/performance-dashboard', icon: <FaChartLine />, label: 'Performance Dashboard' },
      ]
    },
    {
      category: "Reports & Evidence",
      items: [
        { path: '/student/learner-reports', icon: <FaClipboard />, label: 'Learner Reports' },
        { path: '/student/evidence-portfolio', icon: <FaFileAlt />, label: 'Evidence Portfolio' },
      ]
    },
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
          
          {/* Footer Information */}
          <div className="px-4 py-2 text-xs text-gray-400 mt-auto mb-4">
            Student Portal • Version 1.0.0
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

export default StudentSidebar;
