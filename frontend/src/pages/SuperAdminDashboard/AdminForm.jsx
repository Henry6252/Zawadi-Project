import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FormContainer,
  FormTitle,
  FieldContainer,
  Label,
  Input,
  Select,
  Button,
  ResponsiveContainer,
} from '../../styles/FormStyles.js';

// Define constants for cache expiration
const CACHE_EXPIRATION_TIME = 5 * 60 * 1000; // 5 minutes

const AdminForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    school_id: '',
  });
  const [message, setMessage] = useState('');
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    const fetchSchools = async () => {
      const cachedSchools = localStorage.getItem('schools');
      const cacheTimestamp = localStorage.getItem('schools_cache_timestamp');

      if (cachedSchools && cacheTimestamp) {
        const cacheAge = Date.now() - parseInt(cacheTimestamp, 10);
        if (cacheAge < CACHE_EXPIRATION_TIME) {
          setSchools(JSON.parse(cachedSchools));
          return;
        }
      }

      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`);
        setSchools(response.data);
        localStorage.setItem('schools', JSON.stringify(response.data));
        localStorage.setItem('schools_cache_timestamp', Date.now().toString());
      } catch (error) {
        console.error('Error fetching schools:', error);
      }
    };

    fetchSchools();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/users/create-admin`, {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        school_id: formData.school_id, // Associate with school, don't add school data
      });
      setMessage(response.data.message);
      // Clear cached schools to ensure consistency
      localStorage.removeItem('schools');
      localStorage.removeItem('schools_cache_timestamp');
    } catch (error) {
      setMessage('Error: ' + (error.response?.data?.error || error.message));
    }
  };
  
  return (
    <ResponsiveContainer>
      <FormContainer>
        <FormTitle>Create Admin</FormTitle>
        <form onSubmit={handleSubmit}>
          <FieldContainer>
            <Label htmlFor="username">Username</Label>
            <Input type="text" id="username" name="username" value={formData.username} onChange={handleChange} />
          </FieldContainer>
          <FieldContainer>
            <Label htmlFor="email">Email</Label>
            <Input type="email" id="email" name="email" value={formData.email} onChange={handleChange} />
          </FieldContainer>
          <FieldContainer>
            <Label htmlFor="password">Password</Label>
            <Input type="password" id="password" name="password" value={formData.password} onChange={handleChange} />
          </FieldContainer>
          <FieldContainer>
            <Label htmlFor="school_id">School</Label>
            <Select id="school_id" name="school_id" value={formData.school_id} onChange={handleChange}>
              <option value="">Select School</option>
              {schools.map((school) => (
                <option key={school.id} value={school.id}>
                  {school.name}
                </option>
              ))}
            </Select>
          </FieldContainer>
          <Button type="submit">Submit</Button>
          {message && <p>{message}</p>}
        </form>
      </FormContainer>
    </ResponsiveContainer>
  );
};

export default AdminForm;
