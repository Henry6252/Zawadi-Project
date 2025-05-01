import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const DemoForm = () => {
  const [demos, setDemos] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    schoolName: '',
    message: '',
  });

  useEffect(() => {
    // Check if demos are already stored in local storage
    const storedDemos = localStorage.getItem('demos');
    if (storedDemos) {
      setDemos(JSON.parse(storedDemos));
    } else {
      fetchDemos();
    }
  }, []);

  const fetchDemos = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/request-demo`);
      setDemos(response.data.demos);
      localStorage.setItem('demos', JSON.stringify(response.data.demos)); // Store demos in local storage
    } catch (error) {
      console.error('Error fetching demos');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/request-demo`, formData);
      toast.success('Demo request submitted successfully!');
      fetchDemos(); // Fetch and update local storage after submission
      setFormData({ name: '', email: '', phone: '', schoolName: '', message: '' }); // Reset form
    } catch (error) {
      toast.error('Error submitting demo request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/request-demo/${id}`);
      toast.success('Demo request deleted successfully!');
      fetchDemos(); // Fetch and update local storage after deletion
    } catch (error) {
      toast.error('Error deleting demo request');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="bg-[#100D28] rounded-xl shadow-2xl p-8 w-full">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#CCF9FF] mb-1">Request a Demo</h2>
          <div className="w-20 h-1 bg-[#00EFFF] mx-auto mb-4"></div>
          <p className="text-gray-300 text-base">Interested in seeing Zawadii in action? Request a demo now!</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300"
              />
            </div>
            
            <div>
              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300"
              />
            </div>
          </div>
          
          <div>
            <input
              name="schoolName"
              type="text"
              placeholder="School Name"
              required
              value={formData.schoolName}
              onChange={handleChange}
              className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300"
            />
          </div>
          
          <div>
            <textarea
              name="message"
              placeholder="Tell us about your needs"
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full p-4 bg-[#1A1642] border-b-2 border-[#00EFFF] rounded-t-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#CCF9FF] transition duration-300 resize-none"
            ></textarea>
          </div>
          
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#00EFFF] text-[#100D28] font-bold py-4 px-10 rounded-lg hover:bg-[#CCF9FF] transform hover:scale-105 transition duration-300 text-lg shadow-lg shadow-[#00EFFF]/20"
            >
              {isSubmitting ? "SUBMITTING..." : "REQUEST DEMO"}
            </button>
          </div>
        </form>
      </div>
      <ToastContainer position="bottom-right" />
    </section>
  );
};

export default DemoForm;