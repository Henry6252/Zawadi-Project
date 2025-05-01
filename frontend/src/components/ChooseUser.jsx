import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaUserShield, FaUserGraduate, FaChalkboardTeacher } from 'react-icons/fa';

const ChooseUser = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-yellow-50 to-yellow-200 flex flex-col justify-center items-center px-4 sm:px-8 py-16">
      {/* Back Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 text-white bg-orange-700 p-3 rounded-full hover:bg-orange-800 transition-all duration-300 shadow-lg flex items-center justify-center"
        aria-label="Go back to home"
      >
        <FaArrowLeft size={20} />
      </Link>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-orange-700 mb-2">Choose Your Role</h1>
        <div className="w-24 h-1 bg-orange-500 mx-auto mb-4"></div>
        <p className="text-orange-800 text-lg">Select how you'd like to access the Zawadii platform</p>
      </div>

      {/* Role Selection Cards */}
      <div className="flex flex-col sm:flex-row gap-8 w-full max-w-6xl justify-center">
        {/* Admin Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:scale-105 w-full sm:w-80">
          <div className="h-2 bg-green-400"></div>
          <div className="p-8">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaUserShield size={28} className="text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-orange-600 mb-4">Admin (School Manager)</h2>
            <p className="text-gray-600 mb-6">Manage your school, teachers, and resources in one place.</p>
            <Link
              to="/admin-signIn"
              className="block w-full bg-green-400 text-white py-3 rounded-lg text-center font-medium hover:bg-green-500 transition-all"
            >
              Login as Admin
            </Link>
          </div>
        </div>

        {/* Student/Parent Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:scale-105 w-full sm:w-80">
          <div className="h-2 bg-blue-400"></div>
          <div className="p-8">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaUserGraduate size={28} className="text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-blue-600 mb-4">Student / Parent</h2>
            <p className="text-gray-600 mb-6">Access learning resources and track educational progress.</p>
            <Link
              to="/parent-signIn"
              className="block w-full bg-blue-400 text-white py-3 rounded-lg text-center font-medium hover:bg-blue-500 transition-all"
            >
              Login as Student/Parent
            </Link>
          </div>
        </div>

        {/* Teacher Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:scale-105 w-full sm:w-80">
          <div className="h-2 bg-purple-400"></div>
          <div className="p-8">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaChalkboardTeacher size={28} className="text-purple-600" />
            </div>
            <h2 className="text-xl font-bold text-purple-600 mb-4">Teacher</h2>
            <p className="text-gray-600 mb-6">Create assessments and monitor student performance.</p>
            <Link
              to="/teacher-signIn"
              className="block w-full bg-purple-400 text-white py-3 rounded-lg text-center font-medium hover:bg-purple-500 transition-all"
            >
              Login as Teacher
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseUser;

