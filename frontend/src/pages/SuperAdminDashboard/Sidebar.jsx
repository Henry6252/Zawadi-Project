import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaChartLine,
  FaPlug,
  FaSchool,
  FaUsersCog,
  FaUserPlus,
  FaChalkboardTeacher,
  FaUserFriends,
  FaClipboardCheck,
  FaCog,
  FaBookOpen,
  FaBook,
  FaStickyNote,
  FaClipboard,
  FaClock
} from 'react-icons/fa';
import { MdClose, MdMenu, MdExpandMore, MdExpandLess } from 'react-icons/md';
import bg1 from '../../assets/bg1.png';

const SuperAdminSidebar = ({ onToggle }) => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const toggleSidebar = () => {
    const newState = !isSidebarOpen;
    setIsSidebarOpen(newState);
    if (onToggle) onToggle(newState);
  };

  const toggleCategory = (category) => {
    if (expandedCategory === category) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(category);
    }
  };

  // Navigation menu items grouped by category
  const navigationItems = [
    {
      category: "Main",
      items: [
        { path: '/super-admin/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
      ]
    },
    {
      category: "Analytics",
      items: [
        { path: '/super-admin/advanced-analytics', icon: <FaChartLine />, label: 'Advanced Analytics' },
        { path: '/super-admin/integration-options', icon: <FaPlug />, label: 'Integration Options' },
      ]
    },
    {
      category: "School Management",
      items: [
        { path: '/super-admin/add-school', icon: <FaSchool />, label: 'Add School Form' },
        { path: '/super-admin/all-schools-list', icon: <FaSchool />, label: 'Schools' },
      ]
    },
    {
      category: "User Management",
      items: [
        { path: '/super-admin/add-admin', icon: <FaUsersCog />, label: 'Add Admin' },
        { path: '/super-admin/add-teachers', icon: <FaChalkboardTeacher />, label: 'Add Teachers' },
        { path: '/super-admin/add-parents', icon: <FaUserFriends />, label: 'Add Parents' },
      ]
    },
    {
      category: "Assessment",
      items: [
        { path: '/super-admin/schools-assessments', icon: <FaClipboardCheck />, label: 'School Assessments' },
      ]
    },
    {
      category: "Resources",
      isExpandable: true,
      items: [
        { path: '/super-admin/resources/lesson-plans', icon: <FaBookOpen />, label: 'Lesson Plans' },
        { path: '/super-admin/resources/notes', icon: <FaStickyNote />, label: 'Notes' },
        { path: '/super-admin/resources/assessments', icon: <FaClipboard />, label: 'Assessments' },
        { path: '/super-admin/resources/timetable', icon: <FaClock />, label: 'Timetable' },
      ]
    },
    {
      category: "Configuration",
      items: [
        { path: '/super-admin/system-settings', icon: <FaCog />, label: 'Settings' },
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
              {group.isExpandable ? (
                <button 
                  className="w-full flex items-center justify-between px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-4 mb-2"
                  onClick={() => toggleCategory(group.category)}
                >
                  <span>{group.category}</span>
                  {expandedCategory === group.category ? <MdExpandLess /> : <MdExpandMore />}
                </button>
              ) : (
                <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-4 mb-2">
                  {group.category}
                </h3>
              )}
              
              <ul className={`space-y-1 ${group.isExpandable && expandedCategory !== group.category ? 'hidden' : ''}`}>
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
            Super Admin Portal • Version 1.0.0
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

export default SuperAdminSidebar;
