import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { fetchTeacherData } from '../../components/teacherData';

const AdminDashboard = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    fetchAnnouncements();
    fetchTeacherData().then(setTeachers);
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`);
      setAnnouncements(response.data.announcements || []);
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }
  };

  return (
    <div className="flex flex-col bg-gray-100 min-h-screen">
      <div className="p-4 sm:p-0 sm:px-6 lg:px-8 space-y-8">
        {/* Overview Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[ 
              { title: 'Total Students', value: '932' },
              { title: 'Total Teachers', value: '754' },
              { title: 'Total Events', value: '40' },
              { title: 'Total Foods', value: '32k' },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center justify-center text-center"
              >
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="text-2xl font-bold text-blue-500">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Performance and Calendar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* School Performance */}
          <section>
            <h2 className="text-xl font-bold mb-4">School Performance</h2>
            <div className="bg-white shadow-md rounded-lg p-4">
             
            </div>
          </section>

          {/* School Calendar */}
          <section>
            <h2 className="text-xl font-bold mb-4">School Calendar</h2>
            <div className="bg-white shadow-md rounded-lg p-4">
              <h3 className="text-lg font-medium mb-2">May 2023</h3>
              <div className="grid grid-cols-7 gap-2 text-center">
                {[...Array(31)].map((_, i) => (
                  <div
                    key={i}
                    className="p-2 border rounded bg-gray-100 hover:bg-blue-100"
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Teacher Details */}
        <section>
          <h2 className="text-xl font-bold mb-4">Teacher Details</h2>
          <div className="bg-white shadow-md rounded-lg overflow-x-auto">
            <table className="min-w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Subject</th>
                  <th className="p-2 border">Qualification</th>
                  <th className="p-2 border">Experience</th>
                  <th className="p-2 border">Performance</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher) => (
                  <tr key={teacher.id} className="hover:bg-gray-100">
                    <td className="p-2 border">{teacher.name}</td>
                    <td className="p-2 border">{teacher.subject}</td>
                    <td className="p-2 border">{teacher.qualification}</td>
                    <td className="p-2 border">{teacher.experience}</td>
                    <td className="p-2 border">{teacher.performance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Announcements */}
        <section>
          <h2 className="text-xl font-bold mb-4">Announcements</h2>
          <ul className="space-y-2">
            {announcements.map((announcement) => (
              <li
                key={announcement.id}
                className="p-2 bg-white shadow rounded-lg"
              >
                <strong>{announcement.title}</strong> - {announcement.content}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
