import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  ClassesContainer,
  ClassList,
  ClassItem,
  SectionTitle,
} from '../../styles/ClassesStyles';

const SchoolAssessmentClasses = () => {
  const [classes, setClasses] = useState([]);
  const { schoolId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchClasses();
  }, [schoolId]);

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes?schoolId=${schoolId}`);
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const handleClassClick = (classId) => {
    navigate(`/students/${classId}`);
  };

  return (
    <ClassesContainer>
      <SectionTitle>Classes</SectionTitle>
      {classes.length > 0 ? (
        <ClassList>
          {classes.map((classItem) => (
            <ClassItem key={classItem.id} onClick={() => handleClassClick(classItem.id)}>
              {classItem.name}
            </ClassItem>
          ))}
        </ClassList>
      ) : (
        <p>No classes</p>
      )}
    </ClassesContainer>
  );
};

export default SchoolAssessmentClasses;
