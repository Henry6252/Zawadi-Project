import React, { useState } from 'react';
import { FileText, Download, Send, Eye, Edit2, Check, User, Calendar, BookOpen, Award, ChevronDown, Search, ArrowLeft } from 'lucide-react';

const CBCLearnerReport = () => {
  const [showStudentList, setShowStudentList] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('all');
  
  // Sample students database
  const [students] = useState([
    { id: 1, name: "Amara Wanjiku", admissionNo: "CBC/2023/001", grade: "Grade 5", gender: "Female", dob: "2014-03-15", age: 10 },
    { id: 2, name: "Brian Omondi", admissionNo: "CBC/2023/015", grade: "Grade 5", gender: "Male", dob: "2014-05-20", age: 10 },
    { id: 3, name: "Catherine Muthoni", admissionNo: "CBC/2023/028", grade: "Grade 6", gender: "Female", dob: "2013-08-12", age: 11 },
    { id: 4, name: "David Kiplagat", admissionNo: "CBC/2023/042", grade: "Grade 4", gender: "Male", dob: "2015-01-30", age: 9 },
    { id: 5, name: "Esther Akinyi", admissionNo: "CBC/2023/056", grade: "Grade 5", gender: "Female", dob: "2014-11-08", age: 10 },
    { id: 6, name: "Felix Mutua", admissionNo: "CBC/2023/063", grade: "Grade 6", gender: "Male", dob: "2013-04-15", age: 11 },
    { id: 7, name: "Grace Njeri", admissionNo: "CBC/2023/071", grade: "Grade 4", gender: "Female", dob: "2015-07-22", age: 9 },
    { id: 8, name: "Hassan Mohammed", admissionNo: "CBC/2023/089", grade: "Grade 5", gender: "Male", dob: "2014-09-18", age: 10 },
  ]);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [reportStatus, setReportStatus] = useState('draft');

  const [attendance, setAttendance] = useState({
    daysPresent: 58,
    daysAbsent: 2,
    totalDays: 60,
    punctuality: "Excellent"
  });

  const competencyLevels = {
    EE: { label: "Exceeds Expectations", color: "bg-green-600", desc: "Demonstrates exceptional mastery" },
    ME: { label: "Meets Expectations", color: "bg-blue-600", desc: "Demonstrates satisfactory mastery" },
    AE: { label: "Approaches Expectations", color: "bg-yellow-600", desc: "Shows developing competency" },
    BE: { label: "Below Expectations", color: "bg-red-600", desc: "Requires significant support" }
  };

  const [subjects, setSubjects] = useState([
    {
      id: 1,
      name: "Mathematics",
      strands: [
        { name: "Numbers and Operations", level: "EE" },
        { name: "Measurement", level: "ME" },
        { name: "Geometry", level: "ME" }
      ],
      remarks: "The learner demonstrates exceptional mathematical reasoning and problem-solving skills. Shows consistent application of mathematical concepts to real-world situations with confidence.",
      isEditing: false
    },
    {
      id: 2,
      name: "English Language",
      strands: [
        { name: "Listening and Speaking", level: "EE" },
        { name: "Reading", level: "ME" },
        { name: "Writing", level: "ME" }
      ],
      remarks: "The learner shows strong communication skills and actively participates in class discussions. Reading comprehension is progressing well with continued practice.",
      isEditing: false
    },
    {
      id: 3,
      name: "Science and Technology",
      strands: [
        { name: "Scientific Inquiry", level: "ME" },
        { name: "Technology and Engineering", level: "AE" }
      ],
      remarks: "The learner demonstrates curiosity in scientific exploration and asks thought-provoking questions. Continued hands-on activities will enhance understanding of technological concepts.",
      isEditing: false
    },
    {
      id: 4,
      name: "Social Studies",
      strands: [
        { name: "History and Government", level: "ME" },
        { name: "Geography", level: "ME" }
      ],
      remarks: "The learner shows good understanding of social concepts and can relate historical events to current situations. Map reading skills are developing satisfactorily.",
      isEditing: false
    }
  ]);

  const [generalRemarks, setGeneralRemarks] = useState({
    classTeacher: "The learner is diligent and respectful, consistently demonstrating positive learning behaviors. Works well independently and collaborates effectively with peers. Organizational skills and time management are commendable.",
    headTeacher: "A well-rounded learner who shows commitment to academic excellence and co-curricular activities. We encourage continued dedication to learning.",
    isEditingCT: false,
    isEditingHT: false
  });

  const grades = ['all', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8'];

  // Filter students based on search and grade
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.admissionNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === 'all' || student.grade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const handleSelectStudent = (student) => {
    setSelectedStudent(student);
    setShowStudentList(false);
    setPreviewMode(false);
    setReportStatus('draft');
  };

  const handleBackToList = () => {
    setShowStudentList(true);
    setSelectedStudent(null);
  };

  const handleEditSubjectRemarks = (subjectId) => {
    setSubjects(subjects.map(s => 
      s.id === subjectId ? { ...s, isEditing: !s.isEditing } : s
    ));
  };

  const handleSubjectRemarksChange = (subjectId, value) => {
    setSubjects(subjects.map(s => 
      s.id === subjectId ? { ...s, remarks: value } : s
    ));
  };

  const handleGeneralRemarksChange = (type, value) => {
    setGeneralRemarks({ ...generalRemarks, [type]: value });
  };

  const handleSubmitReport = () => {
    setReportStatus('submitted');
    alert('Report submitted to admin for approval!');
  };

  const handleExportPDF = () => {
    alert('Exporting report as PDF...\n\nNote: In production, this would generate a formatted PDF document.');
  };

  // Student List View
  if (showStudentList) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:ml-64">
        <div className="max-w-6xl mx-auto mt-16 lg:mt-0">
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center mb-2">
              <FileText className="mr-2 text-blue-600" size={24} />
              CBC Learner Reports
            </h1>
            <p className="text-sm sm:text-base text-gray-600">Select a student to create or view their report</p>
          </div>

          {/* Search and Filter */}
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
            <div className="flex flex-col md:flex-row gap-3 sm:gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by name or admission number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  className="appearance-none w-full px-4 py-2 pr-10 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  {grades.map(grade => (
                    <option key={grade} value={grade}>
                      {grade === 'all' ? 'All Grades' : grade}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>
          </div>

          {/* Students Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredStudents.map(student => (
              <div
                key={student.id}
                onClick={() => handleSelectStudent(student)}
                className="bg-white rounded-lg shadow-md p-4 sm:p-6 hover:shadow-lg transition cursor-pointer border-2 border-transparent hover:border-blue-500"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="bg-blue-100 rounded-full p-2 sm:p-3">
                    <User className="text-blue-600" size={20} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-blue-600 bg-blue-50 px-2 sm:px-3 py-1 rounded-full">
                    {student.grade}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">{student.name}</h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">{student.admissionNo}</p>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-gray-500">Age: {student.age}</span>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    student.gender === 'Male' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'
                  }`}>
                    {student.gender}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredStudents.length === 0 && (
            <div className="bg-white rounded-lg shadow-md p-8 sm:p-12 text-center">
              <User className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 text-base sm:text-lg">No students found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Report View
  const ReportContent = () => (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white p-4 sm:p-6 md:p-8 text-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">COMPETENCY-BASED CURRICULUM</h1>
        <h2 className="text-base sm:text-lg md:text-xl">LEARNER PROGRESS REPORT</h2>
        <p className="mt-2 text-sm sm:text-base text-blue-100">Term 3, 2024</p>
      </div>

      {/* Learner Bio Section */}
      <div className="p-4 sm:p-6 md:p-8 border-b-2 border-gray-200">
        <div className="flex items-center mb-4">
          <User className="mr-2 text-blue-700" size={20} />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">Learner Information</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 bg-blue-50 p-4 sm:p-6 rounded-lg">
          <div>
            <p className="text-xs sm:text-sm text-gray-600">Full Name</p>
            <p className="font-semibold text-sm sm:text-base text-gray-900">{selectedStudent?.name}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-gray-600">Admission Number</p>
            <p className="font-semibold text-sm sm:text-base text-gray-900">{selectedStudent?.admissionNo}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-gray-600">Grade</p>
            <p className="font-semibold text-sm sm:text-base text-gray-900">{selectedStudent?.grade}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-gray-600">Gender</p>
            <p className="font-semibold text-sm sm:text-base text-gray-900">{selectedStudent?.gender}</p>
          </div>
        </div>
      </div>

      {/* Attendance Summary */}
      <div className="p-4 sm:p-6 md:p-8 border-b-2 border-gray-200">
        <div className="flex items-center mb-4">
          <Calendar className="mr-2 text-blue-700" size={20} />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">Attendance Summary</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-green-50 p-3 sm:p-4 rounded-lg border-l-4 border-green-600">
            <p className="text-xs sm:text-sm text-gray-600">Days Present</p>
            <p className="text-xl sm:text-2xl font-bold text-green-700">{attendance.daysPresent}</p>
          </div>
          <div className="bg-red-50 p-3 sm:p-4 rounded-lg border-l-4 border-red-600">
            <p className="text-xs sm:text-sm text-gray-600">Days Absent</p>
            <p className="text-xl sm:text-2xl font-bold text-red-700">{attendance.daysAbsent}</p>
          </div>
          <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border-l-4 border-blue-600">
            <p className="text-xs sm:text-sm text-gray-600">Total Days</p>
            <p className="text-xl sm:text-2xl font-bold text-blue-700">{attendance.totalDays}</p>
          </div>
          <div className="bg-purple-50 p-3 sm:p-4 rounded-lg border-l-4 border-purple-600">
            <p className="text-xs sm:text-sm text-gray-600">Punctuality</p>
            <p className="text-base sm:text-lg font-bold text-purple-700">{attendance.punctuality}</p>
          </div>
        </div>
      </div>

      {/* Subject Competencies */}
      <div className="p-4 sm:p-6 md:p-8 border-b-2 border-gray-200">
        <div className="flex items-center mb-4 sm:mb-6">
          <BookOpen className="mr-2 text-blue-700" size={20} />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">Subject-wise Competency Assessment</h3>
        </div>

        {subjects.map(subject => (
          <div key={subject.id} className="mb-6 sm:mb-8 border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-4 sm:px-6 py-2 sm:py-3 border-b border-gray-200">
              <h4 className="font-bold text-base sm:text-lg text-gray-900">{subject.name}</h4>
            </div>
            
            <div className="p-4 sm:p-6">
              <div className="mb-4">
                <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-3">Learning Area Strands:</p>
                <div className="space-y-2">
                  {subject.strands.map((strand, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-50 p-3 rounded gap-2">
                      <span className="text-sm sm:text-base text-gray-800">{strand.name}</span>
                      <span className={`${competencyLevels[strand.level].color} text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold text-center`}>
                        {strand.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs sm:text-sm font-semibold text-gray-700">Teacher's Remarks:</p>
                  {!previewMode && (
                    <button
                      onClick={() => handleEditSubjectRemarks(subject.id)}
                      className="text-blue-600 hover:text-blue-800 flex items-center text-xs sm:text-sm"
                    >
                      {subject.isEditing ? <Check size={16} className="mr-1" /> : <Edit2 size={16} className="mr-1" />}
                      {subject.isEditing ? 'Save' : 'Edit'}
                    </button>
                  )}
                </div>
                {subject.isEditing ? (
                  <textarea
                    value={subject.remarks}
                    onChange={(e) => handleSubjectRemarksChange(subject.id, e.target.value)}
                    className="w-full p-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                  />
                ) : (
                  <p className="text-sm sm:text-base text-gray-700 bg-yellow-50 p-3 rounded border-l-4 border-yellow-400 italic">
                    {subject.remarks}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Competency Key */}
      <div className="p-4 sm:p-6 md:p-8 border-b-2 border-gray-200 bg-gray-50">
        <div className="flex items-center mb-4">
          <Award className="mr-2 text-blue-700" size={20} />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">Competency Assessment Key</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {Object.entries(competencyLevels).map(([key, value]) => (
            <div key={key} className="flex items-start space-x-3">
              <span className={`${value.color} text-white px-3 py-1 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap`}>
                {key}
              </span>
              <div>
                <p className="font-semibold text-sm sm:text-base text-gray-900">{value.label}</p>
                <p className="text-xs sm:text-sm text-gray-600">{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* General Remarks */}
      <div className="p-4 sm:p-6 md:p-8">
        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">General Remarks</h3>
        
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center justify-between mb-2">
            <p className="font-semibold text-sm sm:text-base text-gray-800">Class Teacher's Remarks:</p>
            {!previewMode && (
              <button
                onClick={() => setGeneralRemarks({ ...generalRemarks, isEditingCT: !generalRemarks.isEditingCT })}
                className="text-blue-600 hover:text-blue-800 flex items-center text-xs sm:text-sm"
              >
                {generalRemarks.isEditingCT ? <Check size={16} className="mr-1" /> : <Edit2 size={16} className="mr-1" />}
                {generalRemarks.isEditingCT ? 'Save' : 'Edit'}
              </button>
            )}
          </div>
          {generalRemarks.isEditingCT ? (
            <textarea
              value={generalRemarks.classTeacher}
              onChange={(e) => handleGeneralRemarksChange('classTeacher', e.target.value)}
              className="w-full p-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="3"
            />
          ) : (
            <p className="text-sm sm:text-base text-gray-700 bg-blue-50 p-3 sm:p-4 rounded-lg border-l-4 border-blue-600">
              {generalRemarks.classTeacher}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="font-semibold text-sm sm:text-base text-gray-800">Head Teacher's Remarks:</p>
            {!previewMode && (
              <button
                onClick={() => setGeneralRemarks({ ...generalRemarks, isEditingHT: !generalRemarks.isEditingHT })}
                className="text-blue-600 hover:text-blue-800 flex items-center text-xs sm:text-sm"
              >
                {generalRemarks.isEditingHT ? <Check size={16} className="mr-1" /> : <Edit2 size={16} className="mr-1" />}
                {generalRemarks.isEditingHT ? 'Save' : 'Edit'}
              </button>
            )}
          </div>
          {generalRemarks.isEditingHT ? (
            <textarea
              value={generalRemarks.headTeacher}
              onChange={(e) => handleGeneralRemarksChange('headTeacher', e.target.value)}
              className="w-full p-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="3"
            />
          ) : (
            <p className="text-sm sm:text-base text-gray-700 bg-purple-50 p-3 sm:p-4 rounded-lg border-l-4 border-purple-600">
              {generalRemarks.headTeacher}
            </p>
          )}
        </div>
      </div>

      {/* Signatures */}
      <div className="p-4 sm:p-6 md:p-8 bg-gray-50 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 border-t-2 border-gray-200">
        <div>
          <p className="text-xs sm:text-sm text-gray-600 mb-2">Class Teacher</p>
          <div className="border-t-2 border-gray-400 pt-2">
            <p className="text-xs text-gray-500">Signature & Date</p>
          </div>
        </div>
        <div>
          <p className="text-xs sm:text-sm text-gray-600 mb-2">Head Teacher</p>
          <div className="border-t-2 border-gray-400 pt-2">
            <p className="text-xs text-gray-500">Signature & Date</p>
          </div>
        </div>
        <div>
          <p className="text-xs sm:text-sm text-gray-600 mb-2">Parent/Guardian</p>
          <div className="border-t-2 border-gray-400 pt-2">
            <p className="text-xs text-gray-500">Signature & Date</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:ml-64">
      <div className="max-w-6xl mx-auto mt-16 lg:mt-0">
        {/* Header Controls */}
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div className="flex items-center">
              <button
                onClick={handleBackToList}
                className="mr-3 sm:mr-4 p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ArrowLeft className="text-gray-600" size={20} />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
                  <FileText className="mr-2 text-blue-600" size={24} />
                  CBC Learner Report
                </h1>
                <p className="text-sm sm:text-base text-gray-600 mt-1">{selectedStudent?.name} - {selectedStudent?.grade}</p>
              </div>
            </div>
            <div className="flex items-center justify-end">
              <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                reportStatus === 'draft' ? 'bg-gray-200 text-gray-700' :
                reportStatus === 'submitted' ? 'bg-blue-200 text-blue-700' :
                reportStatus === 'approved' ? 'bg-green-200 text-green-700' :
                'bg-red-200 text-red-700'
              }`}>
                {reportStatus.charAt(0).toUpperCase() + reportStatus.slice(1)}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
            <button
              onClick={() => setPreviewMode(!previewMode)}
              className={`flex items-center justify-center px-4 py-2 rounded-lg font-semibold transition text-sm sm:text-base ${
                previewMode 
                  ? 'bg-gray-600 text-white hover:bg-gray-700' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {previewMode ? (
                <>
                  <Edit2 size={18} className="mr-2" />
                  Edit Mode
                </>
              ) : (
                <>
                  <Eye size={18} className="mr-2" />
                  Preview Report
                </>
              )}
            </button>

            <button
              onClick={handleExportPDF}
              className="flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition text-sm sm:text-base"
            >
              <Download size={18} className="mr-2" />
              Export PDF
            </button>

            <button
              onClick={handleSubmitReport}
              disabled={reportStatus !== 'draft'}
              className={`flex items-center justify-center px-4 py-2 rounded-lg font-semibold transition text-sm sm:text-base ${
                reportStatus === 'draft'
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Send size={18} className="mr-2" />
              Submit for Approval
            </button>
          </div>

          {previewMode && (
            <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
              <p className="text-xs sm:text-sm text-yellow-800 font-semibold">
                Preview Mode: You are viewing the final report. Click "Edit Mode" to make changes.
              </p>
            </div>
          )}
        </div>

        {/* Report Content */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <ReportContent />
        </div>
      </div>
    </div>
  );
};

export default CBCLearnerReport;
