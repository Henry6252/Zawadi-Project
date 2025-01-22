import React, { useState } from 'react';

const TermlyGradeBooks = () => {
  const [details, setDetails] = useState({
    className: '',
    studentName: '',
    term: '',
    year: '',
    daysPresent: '',
    daysAbsent: '',
    attendancePercentage: '',
    socialSkills: '',
    behavior: '',
  });

  const [extracurricularActivities, setExtracurricularActivities] = useState(['']);
  const [subjects, setSubjects] = useState([
    { name: '', competencies: [{ area: '', grade: '', comment: '' }] },
  ]);

  const handleDetailsChange = (field, value) => {
    setDetails({ ...details, [field]: value });
  };

  const handleActivityChange = (index, value) => {
    const updatedActivities = [...extracurricularActivities];
    updatedActivities[index] = value;
    setExtracurricularActivities(updatedActivities);
  };

  const addActivity = () => {
    setExtracurricularActivities([...extracurricularActivities, '']);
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
    const gradebookData = {
      details,
      extracurricularActivities,
      subjects,
    };
    try {
      const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(gradebookData),
      });

      if (response.ok) {
        alert('Grade book data saved successfully!');
      } else {
        alert('Failed to save grade book data. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting grade book data:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Termly Teacher's Grade Book</h1>

        {/* General Details */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Class"
            value={details.className}
            onChange={(e) => handleDetailsChange('className', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
          <input
            type="text"
            placeholder="Student Name"
            value={details.studentName}
            onChange={(e) => handleDetailsChange('studentName', e.target.value)}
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

        {/* Attendance */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Attendance</h2>
          <input
            type="number"
            placeholder="Days Present"
            value={details.daysPresent}
            onChange={(e) => handleDetailsChange('daysPresent', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
          <input
            type="number"
            placeholder="Days Absent"
            value={details.daysAbsent}
            onChange={(e) => handleDetailsChange('daysAbsent', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
          <input
            type="text"
            placeholder="Attendance Percentage"
            value={details.attendancePercentage}
            onChange={(e) => handleDetailsChange('attendancePercentage', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
        </div>

        {/* Extracurricular Activities */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Extracurricular Activities</h2>
          {extracurricularActivities.map((activity, index) => (
            <input
              key={index}
              type="text"
              placeholder={`Activity ${index + 1}`}
              value={activity}
              onChange={(e) => handleActivityChange(index, e.target.value)}
              className="w-full px-4 py-2 border rounded mb-2"
            />
          ))}
          <button
            type="button"
            onClick={addActivity}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Add Activity
          </button>
        </div>

        {/* Behavior and Growth */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Behavior and Growth</h2>
          <textarea
            placeholder="Social Skills"
            value={details.socialSkills}
            onChange={(e) => handleDetailsChange('socialSkills', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
          <textarea
            placeholder="Behavior"
            value={details.behavior}
            onChange={(e) => handleDetailsChange('behavior', e.target.value)}
            className="w-full px-4 py-2 border rounded mb-4"
          />
        </div>

        {/* Subjects and Competencies */}
        {subjects.map((subject, subjectIndex) => (
          <div key={subjectIndex} className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Subject {subjectIndex + 1}</h2>
            <input
              type="text"
              placeholder="Subject Name"
              value={subject.name}
              onChange={(e) =>
                handleInputChange(e.target.value, subjectIndex, null, 'name', 'subject')
              }
              className="w-full px-4 py-2 border rounded mb-4"
            />
            {subject.competencies.map((competency, compIndex) => (
              <div key={compIndex} className="mb-4">
                <input
                  type="text"
                  placeholder="Competency Area"
                  value={competency.area}
                  onChange={(e) =>
                    handleInputChange(
                      e.target.value,
                      subjectIndex,
                      compIndex,
                      'area',
                      'competency'
                    )
                  }
                  className="w-full px-4 py-2 border rounded mb-2"
                />
                <input
                  type="text"
                  placeholder="Grade"
                  value={competency.grade}
                  onChange={(e) =>
                    handleInputChange(
                      e.target.value,
                      subjectIndex,
                      compIndex,
                      'grade',
                      'competency'
                    )
                  }
                  className="w-full px-4 py-2 border rounded mb-2"
                />
                <textarea
                  placeholder="Comment"
                  value={competency.comment}
                  onChange={(e) =>
                    handleInputChange(
                      e.target.value,
                      subjectIndex,
                      compIndex,
                      'comment',
                      'competency'
                    )
                  }
                  className="w-full px-4 py-2 border rounded"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() => addCompetency(subjectIndex)}
              className="px-4 py-2 bg-green-500 text-white rounded"
            >
              Add Competency
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addSubject}
          className="px-4 py-2 bg-yellow-500 text-white rounded"
        >
          Add Subject
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded mt-6"
        >
          Submit Grade Book
        </button>
      </div>
    </div>
  );
};

export default TermlyGradeBooks;
