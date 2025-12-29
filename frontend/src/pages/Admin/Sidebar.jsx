import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BsGraphUp, BsBook, BsGear } from 'react-icons/bs';
import { 
  FaUserPlus, 
  FaUserTie, 
  FaBookOpen, 
  FaBullhorn, 
  FaUserCog, 
  FaChalkboardTeacher,
  FaCalendarCheck,
  FaGraduationCap,
  FaHeadset
} from 'react-icons/fa';
import { MdSettings, MdMenu, MdClose, MdSchool, MdAdminPanelSettings } from 'react-icons/md';
import bg1 from '../../assets/bg1.png';

const AdminSidebar = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Navigation menu items grouped by category
  const navigationItems = [
    {
      category: "Overview",
      items: [
        { path: '/admin/dashboard', icon: <BsGraphUp />, label: 'Dashboard' },
      ]
    },
    {
      category: "Academic Setup",
      items: [
        { path: '/admin/classes', icon: <MdSchool />, label: 'Add Classes' },
        { path: '/admin/curriculum-management', icon: <FaBookOpen />, label: 'Curriculum Management' },
      ]
    },
    {
      category: "User Management",
      items: [
        { path: '/admin/students', icon: <FaGraduationCap />, label: 'Add Students' },
        { path: '/admin/teachers', icon: <FaChalkboardTeacher />, label: 'Add Teachers' },
        { path: '/admin/teacher-attendance', icon: <FaCalendarCheck />, label: 'Teacher Attendance' },
      ]
    },
    {
      category: "Communication",
      items: [
        { path: '/admin/communication', icon: <FaBullhorn />, label: 'Notifications' },
      ]
    },
    {
      category: "Approval & Reporting",
      items: [
        { path: '/admin/teacher-reports', icon: <FaUserTie />, label: 'Approve Teacher Reports' },
        { path: '/admin/analytics', icon: <BsGraphUp />, label: 'School Analytics' },
      ]
    },
    {
      category: "Administration",
      items: [
        { path: '/admin/settings', icon: <MdAdminPanelSettings />, label: 'Settings' },
      ]
    },
    {
      category: "Support & Help",
      items: [
        { path: '/contact-us', icon: <FaHeadset />, label: 'Contact Support' },
      ]
    },
    {
  category: "Approval & Reporting",
  items: [
    { path: '/admin/teacher-reports', label: 'Approve Teacher Reports' },
    { path: '/admin/syllabus-coverage', label: 'Syllabus Coverage' },
    { path: '/admin/teacher-performance', label: 'Teacher Performance' },
    { path: '/admin/analytics', label: 'School Analytics' },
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
          
          {/* Admin Info */}
          <div className="px-4 py-4 mt-auto border-t border-gray-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <FaUserCog className="text-white" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">Admin Portal</p>
                <p className="text-xs text-gray-500">Version 1.0.0</p>
              </div>
            </div>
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

export default AdminSidebar;
