import React from 'react';
import { FaTrash, FaEdit } from 'react-icons/fa';

const CurriculumListDisplay = ({ curriculums, handleDeleteCurriculum, handleUpdateCurriculum }) => {
  const getCurriculumsByGradeAndSubject = () => {
    const grades = {};
    curriculums.forEach(curriculum => {
      if (!grades[curriculum.grade]) {
        grades[curriculum.grade] = {};
      }
      if (!grades[curriculum.grade][curriculum.subject]) {
        grades[curriculum.grade][curriculum.subject] = [];
      }
      grades[curriculum.grade][curriculum.subject].push(curriculum);
    });
    return grades;
  };

  const grades = getCurriculumsByGradeAndSubject();

  return (
    <div className="space-y-5">
      {Object.keys(grades).length > 0 ? (
        Object.keys(grades).map(grade => (
          <div key={grade}>
            <h3 className="text-xl font-semibold">{grade}</h3>
            {Object.keys(grades[grade]).map(subject => (
              <div key={subject} className="ml-5">
                <h4 className="font-semibold">{subject}</h4>
                {grades[grade][subject].map(curriculum => (
                  <div key={curriculum.id} className="bg-gray-100 p-4 mb-4 rounded-md flex justify-between items-center">
                    <div>
                      <h4 className="text-lg font-bold">Topic: {curriculum.topic}</h4>
                      <p>Subject: {curriculum.subject}</p>
                      <p>Lesson: {curriculum.lesson}</p>
                      <p>Teacher: {curriculum.teacher ? curriculum.teacher.name : 'No teacher assigned'}</p>
                      <p>Timetable: {curriculum.timetable}</p>
                      <p>Class: {curriculum.class ? curriculum.class.grade : 'No class assigned'}</p>
                      <p>Sub-Topics:</p>
                      <ul>
                        {(Array.isArray(curriculum.subTopics) ? curriculum.subTopics : []).map((subTopic, index) => (
                          <li key={index}>{subTopic}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex space-x-3">
                      <FaEdit
                        onClick={() => handleUpdateCurriculum(curriculum.id, curriculum)}
                        className="cursor-pointer text-yellow-500 hover:text-yellow-700"
                      />
                      <FaTrash
                        onClick={() => handleDeleteCurriculum(curriculum.id)}
                        className="cursor-pointer text-red-500 hover:text-red-700"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))
      ) : (
        <p className="italic text-gray-500">No curriculums available</p>
      )}
    </div>
  );
};

export default CurriculumListDisplay;
