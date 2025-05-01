import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import auth from '../../assets/auth.png'; // Import the image

// Custom styles for toast responsiveness
const customToastStyle = `
  .Toastify__toast-container {
    width: 100%;
    max-width: 400px;
  }
  
  @media only screen and (max-width: 768px) {
    .Toastify__toast-container {
      max-width: 300px;
    }
    .Toastify__toast {
      font-size: 0.9rem;
      padding: 8px 12px !important;
      min-height: 50px !important;
    }
  }
  
  @media only screen and (max-width: 480px) {
    .Toastify__toast-container {
      max-width: 250px;
    }
    .Toastify__toast {
      font-size: 0.8rem;
      padding: 6px 10px !important;
      min-height: 40px !important;
    }
  }
`;

const TeacherSignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false); // Toggle for password visibility
  const [loading, setLoading] = useState(false);

  // Add custom toast styles to the document
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = customToastStyle;
    document.head.appendChild(styleElement);
    
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL}/api/users/login`,  
        { email, password });
      if (response.status === 200) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('role', response.data.role);
        navigate('/teacher/dashboard');
        toast.success('Logged in successfully!');
      } else {
        toast.error('Failed to sign in. Please check your credentials.');
      }
    } catch (error) {
      toast.error('Failed to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${auth})`, // Use the imported image directly here
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundAttachment: 'fixed',
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 bottom-0 bg-black opacity-50"
        style={{
          filter: 'brightness(50%)',
        }}
      ></div>
      <div className="relative z-10 bg-white p-8 rounded-lg shadow-lg max-w-sm w-full">
        <ToastContainer 
          position="top-center" 
          autoClose={5000} 
          hideProgressBar={false}
          limit={3}
          className="responsive-toast"
        />
        <h2 className="text-2xl font-bold text-center text-purple-600 mb-6">Teacher Sign In</h2>
        <form onSubmit={handleSignIn} className="space-y-6">
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
          </div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            />
            <div
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
          >
            {loading ? 'Signing in ...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeacherSignIn;

