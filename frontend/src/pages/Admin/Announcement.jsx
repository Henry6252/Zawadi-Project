import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Announcement = () => {
  const [announcement, setAnnouncement] = useState('');
  const [announcements, setAnnouncements] = useState([]);
  const [selectedSection, setSelectedSection] = useState('Early Years');

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const token = localStorage.getItem('token'); // Retrieve token from localStorage
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`, {
        headers: {
          Authorization: `Bearer ${token}`, // Pass token in the request headers
        },
      });
      setAnnouncements(response.data);
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token'); // Retrieve token from localStorage
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`,
        {
          announcement: announcement,
          section: selectedSection,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // Pass token in the request headers
          },
        }
      );
      toast.success('Announcement sent successfully');
      setAnnouncement('');
      fetchAnnouncements();
    } catch (error) {
      console.error('Error sending announcement:', error);
      toast.error('Error sending announcement');
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token'); // Retrieve token from localStorage
      await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`, // Pass token in the request headers
        },
      });
      toast.success('Announcement deleted successfully');
      fetchAnnouncements();
    } catch (error) {
      console.error('Error deleting announcement:', error);
      toast.error('Error deleting announcement');
    }
  };

  const handleEdit = async (id) => {
    console.log('Edit announcement with id:', id);
  };

  return (
    <div className="flex flex-col lg:flex-row px-6 py-4 lg:pl-36">
      <ToastContainer />
      <div className="flex-1 p-4">
        <h1 className="text-2xl font-bold mb-4">Announcement</h1>
        <form className="mb-6" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="section" className="block text-sm font-medium mb-2">
              Select Section:
            </label>
            <select
              id="section"
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="All Parents">All Parents</option>
              <option value="Early Years">Early Years</option>
              <option value="Middle School">Middle School</option>
              <option value="Junior Secondary">Junior Secondary</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="announcement" className="block text-sm font-medium mb-2">
              Announcement:
            </label>
            <textarea
              id="announcement"
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write your announcement here..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Send Announcement
          </button>
        </form>

        <h2 className="text-xl font-semibold mb-4">Announcements</h2>
        <ul className="space-y-4">
          {announcements.map((announcement) => (
            <li key={announcement.id} className="p-4 border rounded-lg shadow-sm">
              <p className="text-gray-800">
                {announcement.announcement} (Section: {announcement.section})
              </p>
              <div className="mt-2 flex space-x-2">
                <button
                  onClick={() => handleEdit(announcement.id)}
                  className="text-blue-500 hover:text-blue-700"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(announcement.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Announcement;
