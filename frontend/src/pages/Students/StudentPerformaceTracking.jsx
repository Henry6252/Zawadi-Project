import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Calendar, ChevronDown, Filter, Download, Book, X, Award, TrendingUp } from 'lucide-react';

const StudentPerformanceTracking = () => {
  const [timeRange, setTimeRange] = useState('This Term');
  const [activeSubject, setActiveSubject] = useState('');
  const [loading, setLoading] = useState(true);
  const [showAlert, setShowAlert] = useState(true);
  
  // Student data state
  const [student, setStudent] = useState({
    name: "",
    id: "",
    grade: "",
    avatar: "/api/placeholder/40/40"
  });
  
  // Performance data states
  const [subjects, setSubjects] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [studentStats, setStudentStats] = useState({
    overallScore: 0,
    attendanceRate: 0,
    competenciesMastered: 0,
    totalCompetencies: 0
  });
  const [reportData, setReportData] = useState(null);
  const [hasData, setHasData] = useState(false);
  const [competencyProgress, setCompetencyProgress] = useState([]);
  const [teacherComments, setTeacherComments] = useState([]);
  const [upcomingAssessments, setUpcomingAssessments] = useState([]);

  // Fetch data when component mounts
  useEffect(() => {
    fetchStudentData();
  }, []);

  // Fetch data when selected subject/timeframe changes
  useEffect(() => {
    if (activeSubject) {
      fetchSubjectPerformance(activeSubject);
    }
  }, [activeSubject, timeRange]);

  // Fetch student data
  const fetchStudentData = async () => {
    setLoading(true);
    
    try {
      // This would be your API call to fetch student data
      // const response = await fetch('/api/student-profile');
      // const data = await response.json();
      
      // For demonstration, we'll simulate an API delay
      setTimeout(() => {
        // Check if we have data from the API
        const hasStudentData = false; // This would be determined by your API response
        
        if (hasStudentData) {
          // Set student data from API
          // setStudent(data.student);
          // setSubjects(data.subjects);
          // setStudentStats(data.stats);
          // setHasData(true);
          // if (data.subjects.length > 0) {
          //   setActiveSubject(data.subjects[0].id);
          // }
        } else {
          // Set placeholder data indicating no data available
          setStudent({
            name: "Student Name",
            id: "Student ID",
            grade: "Grade Level",
            avatar: "/api/placeholder/40/40"
          });
          
          setSubjects([
            { id: "mathematics", name: "Mathematics" },
            { id: "english", name: "English" },
            { id: "science", name: "Science" },
            { id: "social-studies", name: "Social Studies" }
          ]);
          
          setActiveSubject("mathematics");
          setHasData(false);
        }
        
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error("Error fetching student data:", error);
      setHasData(false);
      setLoading(false);
    }
  };

  // Fetch subject performance data
  const fetchSubjectPerformance = async (subjectId) => {
    setLoading(true);
    
    try {
      // This would be your API call to fetch subject performance data
      // const response = await fetch(`/api/subject-performance/${subjectId}?timeRange=${timeRange}`);
      // const data = await response.json();
      
      // For demonstration, we'll simulate an API delay
      setTimeout(() => {
        // Set empty data indicating no data available
        setPerformanceData([]);
        setAttendanceData([]);
        setCompetencyProgress([]);
        setTeacherComments([]);
        setUpcomingAssessments([]);
        
        setStudentStats({
          overallScore: 0,
          attendanceRate: 0,
          competenciesMastered: 0,
          totalCompetencies: 0
        });
        
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error("Error fetching subject performance:", error);
      setLoading(false);
    }
  };

  // Get current grade based on performance data
  const getCurrentGrade = () => {
    if (!hasData || !studentStats.overallScore) return 'N/A';
    
    const score = studentStats.overallScore;
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'E';
  };

  // Get status text and color based on the current grade
  const getGradeStatus = () => {
    const grade = getCurrentGrade();
    
    switch(grade) {
      case 'A':
        return { text: 'Excellent', color: 'bg-green-100 text-green-800' };
      case 'B':
        return { text: 'Good', color: 'bg-blue-100 text-blue-800' };
      case 'C':
        return { text: 'Satisfactory', color: 'bg-yellow-100 text-yellow-800' };
      case 'D':
        return { text: 'Needs Improvement', color: 'bg-orange-100 text-orange-800' };
      case 'E':
        return { text: 'Needs Help', color: 'bg-red-100 text-red-800' };
      default:
        return { text: 'No Data Available', color: 'bg-gray-100 text-gray-800' };
    }
  };

  const gradeStatus = getGradeStatus();

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Alert Message */}
        {showAlert && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 flex justify-between items-center">
            <div>
              <h3 className="text-blue-800 font-medium">CBC Student Performance Dashboard</h3>
              <p className="text-blue-700 text-sm">Track your child's academic progress including formative and summative assessments.</p>
            </div>
            <button onClick={() => setShowAlert(false)} className="text-blue-500 hover:text-blue-700">
              <X size={18} />
            </button>
          </div>
        )}

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Student Performance</h1>
          <p className="text-gray-600 mt-1">Track academic progress and competency achievements</p>
        </div>

        {/* Student Profile Card */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex items-center">
            <img src={student.avatar} alt="Student" className="h-12 w-12 rounded-full mr-4" />
            <div>
              <h2 className="text-lg font-semibold text-gray-800">{student.name}</h2>
              <p className="text-gray-600 text-sm">{student.grade} • ID: {student.id}</p>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col mb-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="relative">
              <select 
                className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={activeSubject}
                onChange={(e) => setActiveSubject(e.target.value)}
              >
                <option value="">All Subjects</option>
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <ChevronDown size={16} />
              </div>
            </div>
            <div className="relative">
              <select 
                className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <option>This Week</option>
                <option>This Month</option>
                <option>This Term</option>
                <option>This Year</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-10">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
            <p className="mt-3 text-gray-600">Loading student data...</p>
          </div>
        ) : !hasData ? (
          <div className="space-y-6">
            {/* No Data Available Message */}
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <div className="flex justify-center mb-4">
                <Calendar size={48} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">No Performance Data Available</h3>
              <p className="text-gray-600 mb-6">
                We don't have enough data to display your child's performance tracking at this time.
                This could be because:
              </p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6 list-disc list-inside text-left max-w-lg mx-auto">
                <li>The selected term hasn't started or has just begun</li>
                <li>No assessments (formative or summative) have been recorded yet</li>
                <li>The school hasn't uploaded the latest assessment data</li>
              </ul>
              <p className="text-gray-600 text-sm">
                Please check back later or contact your child's school for more information.
              </p>
              <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
                Refresh Data
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Overall Score</p>
                    <h3 className="text-3xl font-bold text-gray-800 mt-1">{studentStats.overallScore}%</h3>
                  </div>
                  <span className={`${gradeStatus.color} rounded-full px-2 py-1 text-xs font-medium`}>
                    {getCurrentGrade()}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">Overall performance across subjects</p>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div>
                  <p className="text-sm font-medium text-gray-500">Attendance Rate</p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-1">{studentStats.attendanceRate}%</h3>
                </div>
                <p className="text-xs text-gray-500 mt-2">School attendance this {timeRange.toLowerCase()}</p>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div>
                  <p className="text-sm font-medium text-gray-500">Competencies Mastered</p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-1">
                    {studentStats.competenciesMastered}/{studentStats.totalCompetencies}
                  </h3>
                </div>
                <p className="text-xs text-gray-500 mt-2">CBC learning achievements</p>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div>
                  <p className="text-sm font-medium text-gray-500">Overall Status</p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-1">{gradeStatus.text}</h3>
                </div>
                <p className="text-xs text-gray-500 mt-2">Current academic standing</p>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Chart */}
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium text-gray-700">Performance Trends</h3>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-500 hover:text-gray-700">
                      <Download size={16} />
                    </button>
                  </div>
                </div>
                {performanceData.length > 0 ? (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={performanceData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="score" stroke="#3B82F6" name="Student Score" strokeWidth={2} />
                        <Line type="monotone" dataKey="average" stroke="#9CA3AF" name="Class Average" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                    <p className="text-gray-500 text-center">
                      No performance data available for the selected subject and time period
                    </p>
                  </div>
                )}
              </div>

              {/* Attendance Chart */}
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium text-gray-700">Attendance Overview</h3>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-500 hover:text-gray-700">
                      <Download size={16} />
                    </button>
                  </div>
                </div>
                {attendanceData.length > 0 ? (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={attendanceData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="attendance" fill="#3B82F6" name="Attendance %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                    <p className="text-gray-500 text-center">
                      No attendance data available for the selected time period
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Competency Progress */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-medium text-gray-700">Competency Progress</h3>
              </div>
              {competencyProgress.length > 0 ? (
                <div className="p-4">
                  {competencyProgress.map((item, index) => (
                    <div key={index} className="mb-3 last:mb-0">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-gray-700">{item.name}</span>
                        <span className="text-sm font-medium text-gray-900">{item.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className="bg-blue-600 h-2.5 rounded-full" 
                          style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center">
                  <p className="text-gray-500">No competency data available for the selected subject</p>
                </div>
              )}
            </div>

            {/* Upcoming Assessments */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-medium text-gray-700">Upcoming Assessments</h3>
              </div>
              {upcomingAssessments.length > 0 ? (
                <div className="divide-y divide-gray-200">
                  {upcomingAssessments.map((item, index) => (
                    <div key={index} className="p-4 flex items-start">
                      <Book size={16} className="text-blue-500 mt-1 mr-3 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="text-sm font-medium text-gray-900">{item.title}</h4>
                          <span className="text-xs text-gray-500">{item.date}</span>
                        </div>
                        <p className="text-xs text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center">
                  <p className="text-gray-500">No upcoming assessments scheduled at this time</p>
                </div>
              )}
            </div>

            {/* Teacher Comments */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-medium text-gray-700">Teacher Comments</h3>
              </div>
              {teacherComments.length > 0 ? (
                <div className="divide-y divide-gray-200">
                  {teacherComments.map((comment, index) => (
                    <div key={index} className="p-4">
                      <div className="flex items-start mb-2">
                        <img className="h-8 w-8 rounded-full mr-2" src="/api/placeholder/32/32" alt="Teacher" />
                        <div>
                          <div className="flex items-center">
                            <h4 className="text-sm font-medium text-gray-900">{comment.teacher}</h4>
                            <span className="mx-1 text-gray-500 text-xs">•</span>
                            <span className="text-xs text-gray-500">{comment.subject}</span>
                          </div>
                          <span className="text-xs text-gray-500">{comment.date}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{comment.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center">
                  <p className="text-gray-500">No teacher comments available for this time period</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-100">
          <h3 className="text-blue-800 font-medium mb-2">Need Help?</h3>
          <p className="text-blue-700 text-sm mb-3">
            If you have any questions about your child's performance or CBC assessment, please contact the class teacher or school administration.
          </p>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm">Contact School</button>
            <button className="bg-white text-blue-600 border border-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 text-sm">View CBC Resources</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentPerformanceTracking;