import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaPhone, FaEnvelope, FaGlobe, FaMapMarkerAlt } from 'react-icons/fa';

const GetInTouchSection = () => {
  const [contacts, setContacts] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      fetchContacts();
    } catch (error) {
      toast.error('Error deleting contact');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    const contactData = Object.fromEntries(formData.entries());

    try {
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/get-in-touch`, contactData);
      toast.success('Message sent successfully!');
      e.target.reset();
      fetchContacts();
    } catch (error) {
      toast.error('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#100D28] rounded-xl shadow-2xl p-8 w-full">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#CCF9FF] mb-1">Get In Touch</h2>
          <div className="w-20 h-1 bg-[#00EFFF] mx-auto mb-4"></div>
          <p className="text-gray-300 text-base max-w-xl mx-auto">We'd love to hear from you. Send us a message!</p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Form Section - LEFT */}
          <div className="lg:w-2/3 w-full">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input
                    name="firstName"
                    type="text"
                    placeholder="First name"
                    required
                    className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300"
                  />
                </div>
                
                <div>
                  <input
                    name="lastName"
                    type="text"
                    placeholder="Last name"
                    required
                    className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300"
                  />
                </div>
              </div>
              
              <div>
                <input
                  name="email"
                  type="email"
                  placeholder="Email address"
                  required
                  className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300"
                />
              </div>
              
              <div>
                <textarea
                  name="message"
                  placeholder="Your message"
                  rows="5"
                  required
                  className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300 resize-none"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#00EFFF] text-[#100D28] font-bold py-4 px-8 rounded-lg hover:bg-[#CCF9FF] transform hover:scale-105 transition duration-300 text-lg shadow-lg shadow-[#00EFFF]/20"
              >
                {isSubmitting ? "SENDING..." : "SUBMIT MESSAGE"}
              </button>
            </form>
          </div>
          
          {/* Contact Info Section - RIGHT */}
          <div className="lg:w-1/3 w-full bg-[#1A1642]/30 backdrop-blur-sm rounded-xl p-8">
            <h3 className="text-2xl font-bold text-[#CCF9FF] mb-2">Contact Info</h3>
            <div className="w-12 h-1 bg-[#00EFFF] mb-6"></div>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="mr-4 text-[#00EFFF]">
                  <FaMapMarkerAlt size={22} />
                </div>
                <div>
                  <p className="font-medium text-[#CCF9FF]">Our Location</p>
                  <p className="text-gray-300 mt-1">Nairobi, Kenya</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 text-[#00EFFF]">
                  <FaPhone size={22} />
                </div>
                <div>
                  <p className="font-medium text-[#CCF9FF]">Phone Number</p>
                  <p className="text-gray-300 mt-1">+254 794 203 261</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 text-[#00EFFF]">
                  <FaEnvelope size={22} />
                </div>
                <div>
                  <p className="font-medium text-[#CCF9FF]">Email Address</p>
                  <p className="text-gray-300 mt-1">hello@zawadii.org</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 text-[#00EFFF]">
                  <FaGlobe size={22} />
                </div>
                <div>
                  <p className="font-medium text-[#CCF9FF]">Website</p>
                  <p className="text-gray-300 mt-1">https://zawadii.tech</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="bottom-right" />
    </section>
  );
};

export default GetInTouchSection;