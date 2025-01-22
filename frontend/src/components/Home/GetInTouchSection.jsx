import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaPhone, FaEnvelope, FaGlobe } from 'react-icons/fa';

const GetInTouchSection = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const storedContacts = localStorage.getItem('contacts');
    if (storedContacts) {
      setContacts(JSON.parse(storedContacts));
    } else {
      fetchContacts();
    }
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/get-in-touch`);
      setContacts(response.data.contacts);
      localStorage.setItem('contacts', JSON.stringify(response.data.contacts));
    } catch (error) {
      console.error('Error fetching contacts');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/get-in-touch/${id}`);
      toast.success('Contact deleted successfully!');
      fetchContacts(); // Refresh the list after deletion
    } catch (error) {
      toast.error('Error deleting contact');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const contactData = Object.fromEntries(formData.entries());

    try {
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/get-in-touch`, contactData);
      toast.success('Message sent successfully!');
      fetchContacts(); // Refresh the list after adding a new contact
    } catch (error) {
      toast.error('Error submitting form');
    }
  };

  return (
    <section className="flex flex-wrap items-center justify-between p-8 bg-[#100D28] rounded-lg shadow-xl w-full">
      {/* Form Section */}
      <form onSubmit={handleSubmit} className="flex flex-col w-full pl-24 lg:w-1/2 space-y-6 mb-8 lg:mb-0">
        <h2 className="text-center text-[#CCF9FF] text-2xl font-bold">Get In Touch</h2>
        <p className="text-center text-gray-400 text-sm">We love to hear from you.</p>
        <div className="flex flex-wrap gap-4">
          <input
            name="firstName"
            type="text"
            placeholder="First name"
            required
            className="w-full sm:w-[48%] p-2 border-b-2 border-white bg-transparent text-white focus:outline-none"
          />
          <input
            name="lastName"
            type="text"
            placeholder="Last name"
            required
            className="w-full sm:w-[48%] p-2 border-b-2 border-white bg-transparent text-white focus:outline-none"
          />
        </div>
        <input
          name="email"
          type="email"
          placeholder="Email address"
          required
          className="w-full p-2 border-b-2 border-white bg-transparent text-white focus:outline-none"
        />
        <textarea
          name="message"
          placeholder="Message"
          rows="4"
          required
          className="w-full p-2 border-b-2 border-white bg-transparent text-white focus:outline-none"
        ></textarea>
        <button
          type="submit"
          className="bg-[#00EFFF] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#00D0E0] transform hover:scale-105 transition duration-300 text-lg"
        >
          SUBMIT MESSAGE
        </button>
      </form>

      {/* Contact Info Section */}
      <div className=" lg:w-1/3 text-center lg:text-left space-y-4">
        <h3 className="text-[#CCF9FF] text-xl font-bold mb-4">Contact Info</h3>
        <div className="text-gray-400 text-sm">
          <p>Nairobi, Kenya</p>
          <p>
            <FaPhone className="inline mr-2" /> 0794 203 261
          </p>
          <p>
            <FaEnvelope className="inline mr-2" /> hello@zawadii.org
          </p>
          <p>
            <FaGlobe className="inline mr-2" /> https://zawadii.tech
          </p>
        </div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default GetInTouchSection;
