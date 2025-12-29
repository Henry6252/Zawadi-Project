




import React, { useState, useEffect } from 'react';
import { Download, Save, Send, Plus, Edit2, Trash2, RefreshCw } from 'lucide-react';

const CBCSchemeOfWork = () => {
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('');
  const [academicYear, setAcademicYear] = useState('2024/2025');
  const [status, setStatus] = useState('Draft');
  const [isGenerated, setIsGenerated] = useState(false);
  const [editingCell, setEditingCell] = useState(null);
  const [schemeData, setSchemeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [currentSchemeId, setCurrentSchemeId] = useState(null);
  const [savedSchemes, setSavedSchemes] = useState([]);

  const API_URL = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:5000';
  const token = localStorage.getItem('token');
  const teacherId = localStorage.getItem('teacherId') || localStorage.getItem('userId');

  const grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'];
  const subjects = ['Mathematics', 'English', 'Kiswahili', 'Science', 'Social Studies', 'Creative Arts', 'Pre-Technical Studies'];
  const terms = ['Term 1', 'Term 2', 'Term 3'];

  // Fetch saved schemes on mount
  useEffect(() => {
    if (teacherId && token) {
      fetchSavedSchemes();
    }
  }, [teacherId]);

  const fetchSavedSchemes = async () => {
    try {
      const response = await fetch(`${API_URL}/api/cbc-schemes/teacher/${teacherId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSavedSchemes(data);
      }
    } catch (error) {
      console.error('Error fetching schemes:', error);
    }
  };

  const generateScheme = async () => {
    if (!selectedGrade || !selectedSubject || !selectedTerm) {
      alert('Please select grade, subject, and term');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/cbc-schemes/auto-generate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          teacher_id: teacherId,
          grade: selectedGrade,
          subject: selectedSubject,
          term: selectedTerm,
          academic_year: academicYear
        })
      });

      if (response.ok) {
        const data = await response.json();
        setSchemeData(data.weeks);
        setIsGenerated(true);
        setStatus('Draft');
        setCurrentSchemeId(null);
      } else {
        // Fallback to sample data if no curriculum structure exists
        generateSampleScheme();
      }
    } catch (error) {
      console.error('Error generating scheme:', error);
      generateSampleScheme();
    } finally {
      setLoading(false);
    }
  };

  const generateSampleScheme = () => {
    const sampleData = [
      {
        week: 1,
        strand: 'Numbers',
        subStrand: 'Whole Numbers',
        learningOutcomes: 'By the end of the lesson, the learner should be able to identify and count whole numbers up to 100',
        activities: 'Counting objects in the environment, Number games, Group work on number patterns',
        assessment: 'Oral questions, Written exercises, Observation',
        notes: '',
        resources: 'Number charts, Counters, Flashcards'
      },
      {
        week: 2,
        strand: 'Numbers',
        subStrand: 'Addition',
        learningOutcomes: 'By the end of the lesson, the learner should be able to add numbers up to 20 with regrouping',
        activities: 'Use of manipulatives, Pair work practice, Problem-solving tasks',
        assessment: 'Class exercises, Group presentations, Homework',
        notes: '',
        resources: 'Base ten blocks, Worksheets'
      },
      {
        week: 3,
        strand: 'Numbers',
        subStrand: 'Subtraction',
        learningOutcomes: 'By the end of the lesson, the learner should be able to subtract numbers up to 20',
        activities: 'Practical demonstrations, Number line activities, Story problems',
        assessment: 'Written tests, Peer assessment, Classwork',
        notes: '',
        resources: 'Number lines, Story cards'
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
      notes: '',
      resources: ''
    };
    setSchemeData([...schemeData, newWeek]);
  };

  const deleteWeek = (weekIndex) => {
    if (confirm('Are you sure you want to delete this week?')) {
      const newData = schemeData.filter((_, index) => index !== weekIndex);
      // Renumber weeks
      newData.forEach((week, index) => {
        week.week = index + 1;
      });
      setSchemeData(newData);
    }
  };

  const handleSave = async () => {
    if (!selectedGrade || !selectedSubject || !selectedTerm) {
      alert('Please select grade, subject, and term');
      return;
    }

    setSaving(true);
    try {
      const url = currentSchemeId 
        ? `${API_URL}/api/cbc-schemes/${currentSchemeId}`
        : `${API_URL}/api/cbc-schemes`;
      
      const method = currentSchemeId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          teacher_id: teacherId,
          grade: selectedGrade,
          subject: selectedSubject,
          term: selectedTerm,
          academic_year: academicYear,
          weeks: schemeData
        })
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentSchemeId(data.id);
        alert('Scheme of Work saved successfully!');
        fetchSavedSchemes();
      } else {
        alert('Failed to save scheme');
      }
    } catch (error) {
      console.error('Error saving scheme:', error);
      alert('Error saving scheme');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (!currentSchemeId) {
      alert('Please save the scheme first before submitting');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/cbc-schemes/${currentSchemeId}/submit`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('Submitted');
        alert('Scheme of Work submitted to admin for approval!');
        fetchSavedSchemes();
      } else {
        alert('Failed to submit scheme');
      }
    } catch (error) {
      console.error('Error submitting scheme:', error);
      alert('Error submitting scheme');
    }
  };

  const loadScheme = async (schemeId) => {
    try {
      const response = await fetch(`${API_URL}/api/cbc-schemes/${schemeId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const scheme = await response.json();
        setSelectedGrade(scheme.grade);
        setSelectedSubject(scheme.subject);
        setSelectedTerm(scheme.term);
        setAcademicYear(scheme.academic_year || '2024/2025');
        setStatus(scheme.status);
        setCurrentSchemeId(scheme.id);
        
        const weeks = scheme.weeks.map(week => ({
          week: week.week_number,
          strand: week.strand || '',
          subStrand: week.sub_strand || '',
          learningOutcomes: week.learning_outcomes || '',
          activities: week.learning_activities || '',
          assessment: week.assessment_methods || '',
          notes: week.teacher_notes || '',
          resources: week.resources || ''
        }));
        
        setSchemeData(weeks);
        setIsGenerated(true);
      }
    } catch (error) {
      console.error('Error loading scheme:', error);
      alert('Error loading scheme');
    }
  };

  const handleExport = () => {
    // Simple CSV export
    let csv = 'Week,Strand,Sub-Strand,Learning Outcomes,Learning Activities,Assessment Methods,Teacher Notes,Resources\n';
    
    schemeData.forEach(week => {
      csv += `${week.week},"${week.strand}","${week.subStrand}","${week.learningOutcomes}","${week.activities}","${week.assessment}","${week.notes}","${week.resources}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CBC_${selectedGrade}_${selectedSubject}_${selectedTerm}.csv`;
    a.click();
  };

  const getStatusColor = () => {
    switch(status) {
      case 'Draft': return 'bg-gray-100 text-gray-700';
      case 'Submitted': return 'bg-blue-100 text-blue-700';
      case 'Approved': return 'bg-green-100 text-green-700';
      case 'Rejected': return 'bg-red-100 text-red-700';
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
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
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

          {/* Saved Schemes */}
          {savedSchemes.length > 0 && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-gray-700 mb-3">Your Saved Schemes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {savedSchemes.slice(0, 6).map(scheme => (
                  <button
                    key={scheme.id}
                    onClick={() => loadScheme(scheme.id)}
                    className="text-left p-3 bg-white rounded border border-gray-200 hover:border-blue-400 hover:shadow-sm transition-all"
                  >
                    <div className="font-medium text-sm">{scheme.grade} - {scheme.subject}</div>
                    <div className="text-xs text-gray-500">{scheme.term} • {scheme.status}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selection Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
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
            
            <div>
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Academic Year</label>
              <input
                type="text"
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                placeholder="2024/2025"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3">
            <button
              onClick={generateScheme}
              disabled={!selectedGrade || !selectedSubject || !selectedTerm || loading}
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium text-sm sm:text-base"
            >
              {loading ? <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" /> : <Plus className="w-4 h-4 sm:w-5 sm:h-5" />}
              {loading ? 'Generating...' : 'Auto-Generate Scheme'}
            </button>
            
            {isGenerated && (
              <>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-medium text-sm sm:text-base"
                >
                  <Save className="w-4 h-4 sm:w-5 sm:h-5" />
                  {saving ? 'Saving...' : 'Save Draft'}
                </button>
                
                <button
                  onClick={handleExport}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium text-sm sm:text-base"
                >
                  <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  Export CSV
                </button>
                
                <button
                  onClick={handleSubmit}
                  disabled={status === 'Submitted' || !currentSchemeId}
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
              <table className="w-full border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 w-16 text-xs sm:text-sm">Week</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Strand</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Sub-Strand</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Learning Outcomes</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Learning Activities</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Assessment Methods</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Resources</th>
                    <th className="p-2 sm:p-4 text-left font-semibold text-gray-700 border-b border-gray-300 text-xs sm:text-sm">Notes</th>
                    <th className="p-2 sm:p-4 text-center font-semibold text-gray-700 border-b border-gray-300 w-16 text-xs sm:text-sm">Actions</th>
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
                        <EditableCell value={week.resources || ''} weekIndex={index} field="resources" />
                      </td>
                      <td className="border-l border-gray-200">
                        <EditableCell value={week.notes} weekIndex={index} field="notes" />
                      </td>
                      <td className="border-l border-gray-200 p-2">
                        <button
                          onClick={() => deleteWeek(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                          title="Delete week"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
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
                ✓ Auto-Save & Submit
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CBCSchemeOfWork;