import React from 'react';

const StudentDashboard = () => {
  return (
    <div className="p-5 md:p-10">
      <div className="max-w-screen-lg mx-auto">
        {/* Overview Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Overview</h2>
          <div className="flex flex-wrap gap-6 justify-around">
            <div className="flex-1 min-w-[200px] max-w-[300px] bg-blue-50 p-5 rounded-lg shadow-md text-center transform transition-transform hover:scale-105">
              <h3 className="text-xl font-semibold mb-2">Assignments</h3>
              <div className="text-3xl font-bold text-blue-500">5</div>
            </div>
            <div className="flex-1 min-w-[200px] max-w-[300px] bg-green-50 p-5 rounded-lg shadow-md text-center transform transition-transform hover:scale-105">
              <h3 className="text-xl font-semibold mb-2">Performance</h3>
              <div className="text-3xl font-bold text-green-500">500</div>
            </div>
            <div className="flex-1 min-w-[200px] max-w-[300px] bg-yellow-50 p-5 rounded-lg shadow-md text-center transform transition-transform hover:scale-105">
              <h3 className="text-xl font-semibold mb-2">Term</h3>
              <div className="text-3xl font-bold text-yellow-500">1</div>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Activity</h2>
          {/* Add content for recent activity */}
          <p className="text-gray-600">No recent activity available.</p>
        </div>

        {/* Upcoming Events Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Upcoming Events</h2>
          {/* Add content for upcoming events */}
          <p className="text-gray-600">No upcoming events scheduled.</p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
