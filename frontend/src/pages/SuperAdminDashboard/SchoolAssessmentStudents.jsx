import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { StudentsContainer, StudentList, StudentItem } from '../../styles/StudentsStyles';

const SchoolAssessmentsStudents = () => {
  const [students, setStudents] = useState([]);
  const { classId } = useParams();

  useEffect(() => {
    fetchStudents();
  }, [classId]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students?classId=${classId}`);
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  return (
    <StudentsContainer>
      {students.length > 0 ? (
        <StudentList>
          {students.map((student) => (
            <StudentItem key={student.id}>{student.name}</StudentItem>
          ))}
        </StudentList>
      ) : (
        <p>No students</p>
      )}
    </StudentsContainer>
  );
};

export default SchoolAssessmentsStudents;
