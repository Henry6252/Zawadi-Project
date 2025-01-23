import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

const ChooseUser = () => {
  return (
    <div className="relative flex flex-col justify-center items-center h-screen bg-yellow-100 px-4 sm:px-8">
      {/* Back Icon */}
      <Link
        to="/"
        className="absolute top-4 left-4 text-white bg-orange-700 p-2 rounded-full hover:bg-orange-800 transition-all"
      >
        <FaArrowLeft size={24} />
      </Link>

      <h1 className="text-3xl font-bold text-center text-orange-700 mb-8">Choose Your Role</h1>

      <div className="flex flex-col sm:flex-row sm:justify-around sm:space-x-8 w-full max-w-6xl">
        <div className="text-center p-6 space-y-4 bg-white shadow-lg rounded-lg w-full sm:w-64">
          <h2 className="text-xl font-bold text-orange-600 pb-3">Admin (School Manager)</h2>
          <Link
            to="/admin-signIn"
            className="bg-green-400 text-white px-10 py-3 rounded-lg hover:bg-green-500 transition-all"
          >
            Login
          </Link>
        </div>

        <div className="text-center p-6 space-y-4 bg-white shadow-lg rounded-lg w-full sm:w-64">
          <h2 className="text-xl font-bold text-blue-600 pb-3">Student / Parent</h2>
          <Link
            to="/parent-signIn"
            className="bg-blue-400 text-white px-10 py-3 rounded-lg hover:bg-blue-500 transition-all"
          >
            Login
          </Link>
        </div>

        <div className="text-center p-6 space-y-4 bg-white shadow-lg rounded-lg w-full sm:w-64">
          <h2 className="text-xl font-bold text-purple-600 pb-3">Teacher</h2>
          <Link
            to="/teacher-signIn"
            className="bg-purple-400 text-white px-10 py-3 rounded-lg hover:bg-purple-500 transition-all"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ChooseUser;
