import React from 'react';

const TeacherDashboard = () => {
  return (
    <div className="p-5 md:p-10">
      <div className="max-w-screen-xl mx-auto">
        <section className="bg-white p-5 rounded-lg shadow-md mb-5">
          <h2 className="mb-5 text-gray-800 text-lg md:text-xl">Overview</h2>
          <div className="flex flex-wrap justify-between gap-5">
            <div className="flex-1 min-w-[200px] max-w-[300px] bg-white p-5 rounded-lg shadow-md text-center transition-transform duration-200 hover:scale-105">
              <h3 className="mb-3 text-xl">Total Students</h3>
              <div className="text-3xl text-blue-600 font-bold">500</div>
            </div>
            <div className="flex-1 min-w-[200px] max-w-[300px] bg-white p-5 rounded-lg shadow-md text-center transition-transform duration-200 hover:scale-105">
              <h3 className="mb-3 text-xl">Total Teachers</h3>
              <div className="text-3xl text-blue-600 font-bold">50</div>
            </div>
            <div className="flex-1 min-w-[200px] max-w-[300px] bg-white p-5 rounded-lg shadow-md text-center transition-transform duration-200 hover:scale-105">
              <h3 className="mb-3 text-xl">Total Classes</h3>
              <div className="text-3xl text-blue-600 font-bold">50</div>
            </div>
          </div>
        </section>

        <section className="bg-white p-5 rounded-lg shadow-md mb-5">
          <h2 className="mb-5 text-gray-800 text-lg md:text-xl">Recent Activity</h2>
          {/* Add a list of recent activity items */}
        </section>

        <section className="bg-white p-5 rounded-lg shadow-md mb-5">
          <h2 className="mb-5 text-gray-800 text-lg md:text-xl">Upcoming Events</h2>
          {/* Add a calendar or list of upcoming events */}
        </section>
      </div>
    </div>
  );
};

export default TeacherDashboard;
