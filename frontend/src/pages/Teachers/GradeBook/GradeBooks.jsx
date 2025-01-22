import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TeachersGradeBook = () => {
  const [details, setDetails] = useState({
    classId: '',
    studentId: '',
    term: '',
    year: '',
  });
  const [subjects, setSubjects] = useState([
    { name: '', competencies: [{ area: '', grade: '', comment: '' }] },
  ]);
  const [isPerformanceSummaryOpen, setPerformanceSummaryOpen] = useState(false);
  const [performanceSummary, setPerformanceSummary] = useState('');

  const navigate = useNavigate();

  const handleDetailsChange = (field, value) => {
    setDetails({ ...details, [field]: value });
  };

  const addSubject = () => {
    setSubjects([...subjects, { name: '', competencies: [{ area: '', grade: '', comment: '' }] }]);
  };

  const addCompetency = (subjectIndex) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[subjectIndex].competencies.push({ area: '', grade: '', comment: '' });
    setSubjects(updatedSubjects);
  };

  const handleInputChange = (value, subjectIndex, competencyIndex, field, type) => {
    const updatedSubjects = [...subjects];
    if (type === 'subject') {
      updatedSubjects[subjectIndex][field] = value;
    } else {
      updatedSubjects[subjectIndex].competencies[competencyIndex][field] = value;
    }
    setSubjects(updatedSubjects);
  };

  const handleSubmit = async () => {
    const gradebookData = { details, subjects, performanceSummary };

    try {
      const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(gradebookData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Grade book data saved:', result);
        alert('Grade book data saved successfully!');
      } else {
        const error = await response.json();
        console.error('Error response:', error);
        alert(`Failed to save grade book data: ${error.message || 'Please try again.'}`);
      }
    } catch (error) {
      console.error('Error submitting grade book data:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg relative">
        <button
          onClick={() => navigate('/teacher/monthly-report-form')}
          className="absolute top-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Termly Report
        </button>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Yearly Teacher's Grade Book</h1>

        {/* Additional Inputs for Class, Student ID, Term, and Year */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Class ID"
            value={details.classId}
            onChange={(e) => handleDetailsChange('classId', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
          <input
            type="text"
            placeholder="Student ID"
            value={details.studentId}
            onChange={(e) => handleDetailsChange('studentId', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
          <input
            type="text"
            placeholder="Term"
            value={details.term}
            onChange={(e) => handleDetailsChange('term', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
          <input
            type="text"
            placeholder="Year"
            value={details.year}
            onChange={(e) => handleDetailsChange('year', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
        </div>

        {subjects.map((subject, subjectIndex) => (
          <div key={subjectIndex} className="mb-6">
            <input
              type="text"
              placeholder="Subject Name"
              value={subject.name}
              onChange={(e) =>
                handleInputChange(e.target.value, subjectIndex, null, 'name', 'subject')
              }
              className="w-full px-4 py-2 border rounded mb-4"
            />
            {subject.competencies.map((competency, competencyIndex) => (
              <div key={competencyIndex} className="mb-4">
                <input
                  type="text"
                  placeholder="Competency Area"
                  value={competency.area}
                  onChange={(e) =>
                    handleInputChange(e.target.value, subjectIndex, competencyIndex, 'area', 'competency')
                  }
                  className="w-full px-4 py-2 border rounded mb-2"
                />
                <input
                  type="text"
                  placeholder="Grade"
                  value={competency.grade}
                  onChange={(e) =>
                    handleInputChange(e.target.value, subjectIndex, competencyIndex, 'grade', 'competency')
                  }
                  className="w-full px-4 py-2 border rounded mb-2"
                />
                <textarea
                  placeholder="Comment"
                  value={competency.comment}
                  onChange={(e) =>
                    handleInputChange(e.target.value, subjectIndex, competencyIndex, 'comment', 'competency')
                  }
                  className="w-full px-4 py-2 border rounded mb-2"
                />
              </div>
            ))}
            <button
              onClick={() => addCompetency(subjectIndex)}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Add Competency
            </button>
          </div>
        ))}
        <button onClick={addSubject} className="bg-green-500 text-white px-4 py-2 rounded">
          Add Subject
        </button>
        <button onClick={handleSubmit} className="bg-purple-500 text-white px-4 py-2 rounded mt-4">
          Submit Grade Book
        </button>

        {/* Performance Summary Button */}
        <div className="mt-6">
          <button
            onClick={() => setPerformanceSummaryOpen((prev) => !prev)}
            className="bg-orange-500 text-white px-4 py-2 rounded"
          >
            Performance Summary
          </button>
          {isPerformanceSummaryOpen && (
            <textarea
              placeholder="Enter performance summary here..."
              value={performanceSummary}
              onChange={(e) => setPerformanceSummary(e.target.value)}
              className="w-full mt-4 px-4 py-2 border rounded"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TeachersGradeBook;
