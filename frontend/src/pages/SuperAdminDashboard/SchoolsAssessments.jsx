import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { FaEdit, FaTrash } from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';
import {
  Container,
  SchoolCard,
  SchoolDetails,
  SchoolName,
  SchoolInfo,
  IconContainer,
  Icon,
} from '../../styles/SchoolsAssessmentsStyles';

const SchoolsAssessments = () => {
  const [schools, setSchools] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`);
      setSchools(response.data);
      toast.success('Schools loaded successfully!');
    } catch (error) {
      toast.error('Failed to fetch schools.');
    }
  };

  const handleSchoolClick = (schoolId) => {
    navigate(`/classes/${schoolId}`);
  };

  return (
    <Container>
      <ToastContainer />
      {schools.map((school) => (
        <SchoolCard key={school.id} onClick={() => handleSchoolClick(school.id)}>
          <SchoolDetails>
            <SchoolName>{school.name}</SchoolName>
            <SchoolInfo>{school.location}</SchoolInfo>
            <SchoolInfo>{school.address}</SchoolInfo>
          </SchoolDetails>
          <IconContainer>
            <Icon>
              <FaEdit size={20} />
            </Icon>
            <Icon>
              <FaTrash size={20} />
            </Icon>
          </IconContainer>
        </SchoolCard>
      ))}
    </Container>
  );
};

export default SchoolsAssessments;
