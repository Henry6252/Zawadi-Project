import React, { useState } from 'react';
import { Download, Save, Send, Plus, Edit2 } from 'lucide-react';

const CBCSchemeOfWork = () => {
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('');
  const [status, setStatus] = useState('Draft');
  const [isGenerated, setIsGenerated] = useState(false);
  const [editingCell, setEditingCell] = useState(null);
  const [schemeData, setSchemeData] = useState([]);

  const grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'];
  const subjects = ['Mathematics', 'English', 'Kiswahili', 'Science', 'Social Studies', 'Creative Arts', 'Pre-Technical Studies'];
  const terms = ['Term 1', 'Term 2', 'Term 3'];

  const generateScheme = () => {
    const sampleData = [
      {
        week: 1,
        strand: 'Numbers',
        subStrand: 'Whole Numbers',
        learningOutcomes: 'By the end of the lesson, the learner should be able to identify and count whole numbers up to 100',
        activities: 'Counting objects in the environment, Number games, Group work on number patterns',
        assessment: 'Oral questions, Written exercises, Observation',
        notes: ''
      },
      {
        week: 2,
        strand: 'Numbers',
        subStrand: 'Addition',
        learningOutcomes: 'By the end of the lesson, the learner should be able to add numbers up to 20 with regrouping',
        activities: 'Use of manipulatives, Pair work practice, Problem-solving tasks',
        assessment: 'Class exercises, Group presentations, Homework',
        notes: ''
      },
      {
        week: 3,
        strand: 'Numbers',
        subStrand: 'Subtraction',
        learningOutcomes: 'By the end of the lesson, the learner should be able to subtract numbers up to 20',
        activities: 'Practical demonstrations, Number line activities, Story problems',
        assessment: 'Written tests, Peer assessment, Classwork',
        notes: ''
      },
      {
        week: 4,
        strand: 'Measurement',
        subStrand: 'Length',
        learningOutcomes: 'By the end of the lesson, the learner should be able to measure and compare lengths using non-standard units',
        activities: 'Measuring classroom objects, Comparison activities, Recording measurements',
        assessment: 'Practical assessment, Observation checklist, Group work',
        notes: ''
      },
      {
        week: 5,
        strand: 'Geometry',
        subStrand: 'Shapes',
        learningOutcomes: 'By the end of the lesson, the learner should be able to identify and name 2D shapes',
        activities: 'Shape sorting, Drawing activities, Shape hunts in environment',
        assessment: 'Oral questions, Portfolio assessment, Practical tasks',
        notes: ''
      }
    ];
    
    setSchemeData(sampleData);
    setIsGenerated(true);
    setStatus('Draft');
  };

  const handleCellEdit = (weekIndex, field, value) => {
    const newData = [...schemeData];
    newData[weekIndex][field] = value;
    setSchemeData(newData);
  };

  const addWeek = () => {
    const newWeek = {
      week: schemeData.length + 1,
      strand: '',
      subStrand: '',
      learningOutcomes: '',
      activities: '',
      assessment: '',
      notes: ''
    };
    setSchemeData([...schemeData, newWeek]);
  };

  const handleSave = () => {
    alert('Scheme of Work saved successfully!');
  };

  const handleExport = () => {
    alert('Exporting to PDF...');
  };

  const handleSubmit = () => {
    setStatus('Submitted');
    alert('Scheme of Work submitted to admin for approval!');
  };

  const getStatusColor = () => {
    switch(status) {
      case 'Draft': return 'bg-gray-100 text-gray-700';
      case 'Submitted': return 'bg-blue-100 text-blue-700';
      case 'Approved': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const EditableCell = ({ value, weekIndex, field }) => {
    const isEditing = editingCell === `${weekIndex}-${field}`;
    
    if (isEditing) {
      return (
        <textarea
          className="w-full p-2 border border-blue-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          value={value}
          onChange={(e) => handleCellEdit(weekIndex, field, e.target.value)}
          onBlur={() => setEditingCell(null)}
          autoFocus
          rows={3}
        />
      );
    }
    
    return (
      <div 
        className="p-2 cursor-pointer hover:bg-gray-50 rounded min-h-[60px] group relative"
        onClick={() => setEditingCell(`${weekIndex}-${field}`)}
      >
        <span className="text-sm">{value || <span className="text-gray-400 italic">Click to edit</span>}</span>
        <Edit2 className="w-3 h-3 absolute top-2 right-2 text-gray-400 opacity-0 group-hover:opacity-100" />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 lg:ml-64 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto pt-16 lg:pt-0">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">CBC Curriculum Planning</h1>
              <p className="text-sm sm:text-base text-gray-600">Competency Based Curriculum - KICD Aligned</p>
            </div>
            <div className={`px-3 sm:px-4 py-2 rounded-full font-semibold text-sm ${getStatusColor()}`}>
              {status}
            </div>
          </div>

          {/* Selection Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Grade</label>
              <select
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
              >
                <option value="">Select Grade</option>
                {grades.map(grade => (
                  <option key={grade} value={grade}>{grade}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <select
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                <option value="">Select Subject</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Term</label>
              <select
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                value={selectedTerm}
                onChange={(e) => setSelectedTerm(e.target.value)}
              >
                <option value="">Select Term</option>
                {terms.map(term => (
                  <option key={term} value={term}>{term}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3">
            <button
              onClick={generateScheme}
              disabled={!selectedGrade || !selectedSubject || !selectedTerm}
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium text-sm sm:text-base"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              Auto-Generate Scheme
            </button>
            
            {isGenerated && (
              <>
                <button
                  onClick={handleSave}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium text-sm sm:text-base"
                >
                  <Save className="w-4 h-4 sm:w-5 sm:h-5" />
                  Save Draft
                </button>
                
                <button
                  onClick={handleExport}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium text-sm sm:text-base"
                >
                  <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  Export PDF
                </button>
                
                <button
                  onClick={handleSubmit}
                  disabled={status === 'Submitted'}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium text-sm sm:text-base"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  Submit to Admin
                </button>
              </>
            )}
          </div>

          {/* Progress Indicator */}
          {isGenerated && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-700 text-sm sm:text-base">Progress</span>
                <span className="text-xs sm:text-sm text-gray-600">{schemeData.length} weeks covered</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min((schemeData.length / 14) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Scheme of Work Table */}
        {isGenerated && (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 w-16 sm:w-20 text-xs sm:text-sm">Week</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Strand</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Sub-Strand</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Learning Outcomes</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Learning Activities</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Assessment Methods</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Teacher Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {schemeData.map((week, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="p-2 sm:p-4 font-medium text-gray-900 text-sm sm:text-base">{week.week}</td>
                      <td className="border-l border-gray-200">
                        <EditableCell value={week.strand} weekIndex={index} field="strand" />
                      </td>
                      <td className="border-l border-gray-200">
                        <EditableCell value={week.subStrand} weekIndex={index} field="subStrand" />
                      </td>
                      <td className="border-l border-gray-200">
                        <EditableCell value={week.learningOutcomes} weekIndex={index} field="learningOutcomes" />
                      </td>
                      <td className="border-l border-gray-200">
                        <EditableCell value={week.activities} weekIndex={index} field="activities" />
                      </td>
                      <td className="border-l border-gray-200">
                        <EditableCell value={week.assessment} weekIndex={index} field="assessment" />
                      </td>
                      <td className="border-l border-gray-200">
                        <EditableCell value={week.notes} weekIndex={index} field="notes" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add Week Button */}
            <div className="p-3 sm:p-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={addWeek}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-medium text-sm sm:text-base"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                Add Week
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isGenerated && (
          <div className="bg-white rounded-lg shadow-sm p-8 sm:p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Edit2 className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Ready to Create Your Curriculum Plan?</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6">
                Select your grade, subject, and term above, then click "Auto-Generate Scheme" to get started with KICD-aligned CBC content.
              </p>
              <div className="text-xs sm:text-sm text-gray-500">
                ✓ KICD Aligned<br />
                ✓ Fully Editable<br />
                ✓ Export to PDF
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CBCSchemeOfWork;
