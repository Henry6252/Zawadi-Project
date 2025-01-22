import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Form, FormGroup, Label, Input, Select, Button } from '../../styles/AddSchoolFormStyles';

const STORAGE_KEY = 'schoolData';
const EXPIRATION_TIME = 60 * 60 * 1000; // 1 hour

const AddSchoolForm = () => {
  const [form, setForm] = useState({
    name: '',
    address: '',
    director: '',
    location: '',
    numberOfStudents: '',
    plan: 'free',
  });

  useEffect(() => {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      const now = new Date().getTime();
      if (now - parsedData.timestamp < EXPIRATION_TIME) {
        setForm(parsedData.data);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`, {
        name: form.name,
        address: form.address,
        director: form.director,
        location: form.location,
        number_of_students: form.numberOfStudents,
        plan: form.plan,
      });

      const now = new Date().getTime();
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ data: form, timestamp: now }) 
      );

      toast.success('School added successfully!');
      setForm({
        name: '',
        address: '',
        director: '',
        location: '',
        numberOfStudents: '',
        plan: 'free',
      });
    } catch (error) {
      toast.error('Failed to add school. Please try again.');
    }
  };

  return (
    <>
      <ToastContainer />
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>School Name</Label>
          <Input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>Address</Label>
          <Input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>Director/Headmaster</Label>
          <Input
            type="text"
            name="director"
            value={form.director}
            onChange={handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>Location</Label>
          <Input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>Number of Students</Label>
          <Input
            type="number"
            name="numberOfStudents"
            value={form.numberOfStudents}
            onChange={handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>Plan</Label>
          <Select
            name="plan"
            value={form.plan}
            onChange={handleChange}
            required
          >
            <option value="free">Free Plan</option>
            <option value="silver">Silver Plan</option>
            <option value="gold">Gold Plan</option>
          </Select>
        </FormGroup>
        <Button type="submit">Add School</Button>
      </Form>
    </>
  );
};

export default AddSchoolForm;
