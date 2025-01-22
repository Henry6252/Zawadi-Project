import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styled from 'styled-components';

const Container = styled.div`
  padding: 20px;
  font-family: Arial, sans-serif;
  background-color: #f9f9f9;
`;

const Title = styled.h2`
  color: #333;
  text-align: center;
  margin-bottom: 20px;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li`
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  h4 {
    margin: 0 0 10px;
    color: #007bff;
  }

  p {
    margin: 5px 0;
    color: #555;
    font-size: 14px;
  }
`;

const NoData = styled.p`
  text-align: center;
  color: #777;
`;

const AllSummativeAssessments = () => {
  const [assessments, setAssessments] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/summative-teacher-assessments`)
      .then((response) => {
        setAssessments(response.data);
      })
      .catch((error) => console.error('Error fetching assessments:', error));
  }, []);

  return (
    <Container>
      <Title>All Summative Assessments</Title>
      {assessments.length > 0 ? (
        <List>
          {assessments.map((assessment) => (
            <ListItem key={assessment.id}>
              <h4>{assessment.title}</h4>
              <p>{assessment.description}</p>
              <p>Class: {assessment.classId}</p>
              <p>Subject: {assessment.subject}</p>
              <p>Date: {assessment.date}</p>
              <p>Duration: {assessment.duration} minutes</p>
              <p>Total Marks: {assessment.totalMarks}</p>
              <p>Assessment Type: {assessment.assessmentType}</p>
              <p>Learning Outcomes: {assessment.learningOutcomes}</p>
              <p>Weightage: {assessment.weightage}</p>
              <p>Rubric: {assessment.rubric}</p>
            </ListItem>
          ))}
        </List>
      ) : (
        <NoData>No assessments found.</NoData>
      )}
    </Container>
  );
};

export default AllSummativeAssessments;
