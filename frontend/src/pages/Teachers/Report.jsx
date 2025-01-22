// ParentComponent.jsx
import React from 'react';
import StudentForm from './ReportForm';

const ParentComponent = () => {
  const handleFormSubmit = (data) => {
    // Handle the form data submission logic here
    console.log('Form data submitted:', data);
  };

  return (
    <div>
      <h1>Submit Report</h1>
      < StudentForm onSubmit={handleFormSubmit} />
    </div>
  );
};

export default ParentComponent;
