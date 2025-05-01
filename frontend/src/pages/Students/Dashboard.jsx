import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  BookOpen, 
  Award, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  Bell, 
  User,
  BookMarked
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [currentDate] = useState(new Date());
  const [studentData, setStudentData] = useState({
    assignments: 0,
    performance: 0,
    attendance: 0
  });
  const [studentProfile, setStudentProfile] = useState({
    name: "",
    grade: "",
    rollNumber: ""
  });
  const [performanceData, setPerformanceData] = useState({
    subjects: [],
    assessments: [],
    overall: 0,
    termPerformance: []
  });
  const navigate = useNavigate();

  // Function to determine current term based on date
  const determineCurrentTerm = (date) => {
    const month = date.getMonth(); // 0-based (0 = January)
    
    // Term 1: January to early April (0-3)
    if (month >= 0 && month <= 2) {
      return {
        term: 1,
        weeksLeft: 12 - Math.floor((date - new Date(date.getFullYear(), 0, 1)) / (7 * 24 * 60 * 60 * 1000))
      };
    }
    // April Holiday (3)
    else if (month === 3) {
      return { term: "April Holiday", weeksLeft: 0 };
    }
    // Term 2: May to early August (4-7)
    else if (month >= 4 && month <= 6) {
      return {
        term: 2,
        weeksLeft: 12 - Math.floor((date - new Date(date.getFullYear(), 4, 1)) / (7 * 24 * 60 * 60 * 1000))
      };
    }
    // August Holiday (7)
    else if (month === 7) {
      return { term: "August Holiday", weeksLeft: 0 };
    }
    // Term 3: September to late November / early December (8-11)
    else if (month >= 8 && month <= 10) {
      return {
        term: 3,
        weeksLeft: 12 - Math.floor((date - new Date(date.getFullYear(), 8, 1)) / (7 * 24 * 60 * 60 * 1000))
      };
    }
    // December Holiday (11)
    else {
      return { term: "December Holiday", weeksLeft: 0 };
    }
  };

  useEffect(() => {
    // Fetch student profile and data
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          navigate('/parent/signin');
          return;
        }

        // Fetch parent info from API or localStorage
        const storedParentData = localStorage.getItem('parentInfo');
        let parentInfo;
        
        if (storedParentData) {
          parentInfo = JSON.parse(storedParentData);
        } else {
          const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/users/parent/profile`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          
          if (!response.ok) {
            throw new Error('Failed to fetch profile');
          }
          
          parentInfo = await response.json();
        }

        // Mock data for assessments similar to the StudentPerformanceTracker
        const mockAssessments = [
          {
            title: "Mid-Term Exam",
            subject: "Mathematics",
            assessmentType: "Exam",
            dueDate: new Date(new Date().getTime() - 12 * 24 * 60 * 60 * 1000), // 12 days ago
            obtainedMarks: 38,
            totalMarks: 50,
            completionStatus: "completed",
            term: "Term 1"
          },
          {
            title: "History Essay",
            subject: "History",
            assessmentType: "Assignment",
            dueDate: new Date(new Date().getTime() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
            obtainedMarks: 42,
            totalMarks: 50,
            completionStatus: "completed",
            term: "Term 1"
          },
          {
            title: "Science Project",
            subject: "Science",
            assessmentType: "Project",
            dueDate: new Date(new Date().getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
            completionStatus: "pending",
            term: "Term 1"
          },
          {
            title: "English Literature Review",
            subject: "English",
            assessmentType: "Test",
            dueDate: new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
            completionStatus: "pending",
            term: "Term 1"
          },
          {
            title: "Physical Education Assessment",
            subject: "Physical Ed.",
            assessmentType: "Practical",
            dueDate: new Date(new Date().getTime() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
            obtainedMarks: 47,
            totalMarks: 50,
            completionStatus: "completed",
            term: "Term 1"
          }
        ];

        // Calculate subject performance based on completed assessments
        const subjectMap = {};
        let totalScore = 0;
        let totalPossible = 0;
        
        mockAssessments.forEach(assessment => {
          if (assessment.completionStatus === 'completed' && assessment.obtainedMarks !== undefined) {
            const score = assessment.obtainedMarks / assessment.totalMarks * 100;
            
            if (!subjectMap[assessment.subject]) {
              subjectMap[assessment.subject] = {
                totalScore: 0,
                assessmentCount: 0
              };
            }
            
            subjectMap[assessment.subject].totalScore += score;
            subjectMap[assessment.subject].assessmentCount += 1;
            
            totalScore += assessment.obtainedMarks;
            totalPossible += assessment.totalMarks;
          }
        });
        
        const subjectPerformance = Object.keys(subjectMap).map(subject => ({
          subject,
          performance: Math.round(subjectMap[subject].totalScore / subjectMap[subject].assessmentCount)
        }));
        
        // Add subjects without completed assessments so we have all 5 subjects
        ['Mathematics', 'Science', 'English', 'History', 'Physical Ed.'].forEach(subject => {
          if (!subjectMap[subject]) {
            subjectPerformance.push({
              subject,
              performance: null // Null indicates no data
            });
          }
        });
        
        // Calculate overall performance
        const overallPerformance = totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : null;
        
        // Mock term performance (could be calculated from assessments in a real app)
        const termPerformance = [
          { term: "Term 1", performance: overallPerformance || Math.floor(Math.random() * 15 + 75) },
          { term: "Term 2", performance: null }, // No data yet for future terms
          { term: "Term 3", performance: null }
        ];
        
        // Set the profile data
        setStudentProfile({
          name: parentInfo.username || "Student",
          grade: "Grade " + (Math.floor(Math.random() * 6) + 4), // Random grade between 4-9
          rollNumber: "CBC" + Math.floor(Math.random() * 10000)
        });
        
        // Set student performance data
        setPerformanceData({
          subjects: subjectPerformance,
          assessments: mockAssessments,
          overall: overallPerformance || 0,
          termPerformance: termPerformance
        });
        
        // Set dashboard summary data
        setStudentData({
          assignments: mockAssessments.filter(a => a.completionStatus === 'pending').length,
          performance: overallPerformance || 0,
          attendance: (Math.random() * 10 + 90).toFixed(1) // Random value between 90-100
        });
        
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [navigate]);

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    // Create an array for the days of the week
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    // Empty cells for days before the first day of the month
    const emptyCells = Array(firstDayOfMonth).fill(null);
    
    // Days of the month
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    
    return { daysOfWeek, calendar: [...emptyCells, ...days] };
  };

  const { daysOfWeek, calendar } = generateCalendarDays();

  // Get current term information
  const currentTermInfo = determineCurrentTerm(currentDate);
  
  // Get pending assessments count
  const pendingAssessments = performanceData.assessments.filter(a => a.completionStatus === 'pending').length;
  
  // Format performance value for display
  const formatPerformanceDisplay = (value) => {
    if (value === null || value === undefined) return 'N/A';
    return `${value}%`;
  };
  
  // Determine performance trend
  const determinePerformanceTrend = (value) => {
    if (value === null || value === undefined) return 'neutral';
    if (value >= 85) return 'up';
    if (value >= 70) return 'neutral';
    return 'down';
  };
  
  // Determine performance status text
  const getPerformanceStatusText = (value) => {
    if (value === null || value === undefined) return 'No data available';
    if (value >= 85) return 'Excellent';
    if (value >= 70) return 'Good standing';
    if (value >= 50) return 'Needs improvement';
    return 'Requires attention';
  };
  
  const overviewCards = [
    { 
      title: 'Assignments', 
      value: pendingAssessments, 
      icon: <BookOpen size={24} className="text-blue-600" />,
      change: pendingAssessments > 0 ? `${pendingAssessments} due soon` : 'All completed',
      trend: pendingAssessments > 3 ? 'down' : 'neutral'
    },
    { 
      title: 'Performance', 
      value: formatPerformanceDisplay(studentData.performance), 
      icon: <Award size={24} className="text-green-600" />,
      change: getPerformanceStatusText(studentData.performance),
      trend: determinePerformanceTrend(studentData.performance)
    },
    { 
      title: 'Term', 
      value: typeof currentTermInfo.term === 'number' ? currentTermInfo.term : 'Holiday', 
      icon: <CalendarIcon size={24} className="text-yellow-600" />,
      change: typeof currentTermInfo.term === 'number' ? 
        `${currentTermInfo.weeksLeft} weeks left` : 
        currentTermInfo.term,
      trend: 'neutral'
    },
    { 
      title: 'Attendance', 
      value: `${studentData.attendance}%`, 
      icon: <User size={24} className="text-purple-600" />,
      change: studentData.attendance > 95 ? 'Excellent' : 'Good standing',
      trend: studentData.attendance > 95 ? 'up' : 'neutral'
    }
  ];

  // Generate a better list of subject performance by including all subjects
  // and handling missing data appropriately
  const getSubjectPerformance = () => {
    return performanceData.subjects.map(item => ({
      subject: item.subject,
      performance: item.performance || 0,
      hasData: item.performance !== null
    }));
  };

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">CBC Student Dashboard</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full">
              <Bell size={20} />
              <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                {pendingAssessments > 0 ? pendingAssessments : 0}
              </span>
            </button>
          </div>
          <div className="flex items-center space-x-2 bg-gray-100 p-2 rounded-lg">
            <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-white overflow-hidden">
              <User size={16} />
            </div>
            <span className="font-medium text-gray-700">{studentProfile.name}</span>
            <ChevronDown size={16} className="text-gray-500" />
          </div>
        </div>
      </header>
      
      <div className="flex-1 p-4 md:p-6 space-y-6">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <>
            {/* Overview Section */}
            <section className="mb-6">
              <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                <TrendingUp size={20} className="mr-2 text-blue-600" />
                Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {overviewCards.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white shadow-sm rounded-xl p-5 hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-500">{item.title}</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{item.value}</p>
                      </div>
                      <div className="bg-blue-50 p-3 rounded-lg">
                        {item.icon}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center">
                      <span className={`text-sm font-medium ${
                        item.trend === 'up' ? 'text-green-600' : 
                        item.trend === 'down' ? 'text-red-600' : 
                        'text-gray-600'
                      }`}>
                        {item.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Student Profile */}
              <section className="bg-white shadow-sm rounded-xl p-5">
                <h2 className="text-lg font-bold mb-4 text-gray-800 flex items-center">
                  <User size={18} className="mr-2 text-blue-600" />
                  Student Profile
                </h2>
                <div className="flex flex-col items-center">
                  <div className="h-24 w-24 rounded-full bg-blue-100 overflow-hidden mb-4 flex items-center justify-center text-blue-600 text-2xl font-bold border-2 border-blue-200">
                    {studentProfile.name.split(' ').map(name => name.charAt(0)).join('').toUpperCase().substring(0, 2)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{studentProfile.name}</h3>
                  <p className="text-gray-600">Class: {studentProfile.grade}</p>
                  <p className="text-gray-600">Roll No: {studentProfile.rollNumber}</p>
                  
                  <div className="w-full mt-4 pt-4 border-t border-gray-100">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-blue-50 p-3 rounded-lg text-center">
                        <p className="text-sm text-gray-600">Attendance</p>
                        <p className="text-lg font-bold text-blue-600">{studentData.attendance}%</p>
                      </div>
                      <div className="bg-green-50 p-3 rounded-lg text-center">
                        <p className="text-sm text-gray-600">Overall Performance</p>
                        <p className="text-lg font-bold text-green-600">
                          {studentData.performance ? `${studentData.performance}%` : 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Academic Performance */}
              <section className="bg-white shadow-sm rounded-xl p-5 lg:col-span-2">
                <h2 className="text-lg font-bold mb-4 text-gray-800 flex items-center">
                  <Award size={18} className="mr-2 text-blue-600" />
                  Academic Performance
                </h2>
                <div className="space-y-4">
                  {getSubjectPerformance().map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">{item.subject}</span>
                        <span className="text-sm font-medium text-gray-700">
                          {item.hasData ? `${item.performance}%` : 'No data yet'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        {item.hasData ? (
                          <div 
                            className={`h-2 rounded-full ${
                              item.performance >= 90 ? 'bg-green-600' : 
                              item.performance >= 75 ? 'bg-blue-600' : 
                              item.performance >= 60 ? 'bg-yellow-600' : 
                              'bg-red-600'
                            }`}
                            style={{ width: `${item.performance}%` }}
                          ></div>
                        ) : (
                          <div className="h-2 rounded-full bg-gray-300 w-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <button 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm flex items-center mx-auto"
                    onClick={() => navigate('/student/performance')}
                  >
                    <BookMarked size={16} className="mr-2" />
                    View Detailed Report
                  </button>
                </div>
              </section>
            </div>

            {/* Recent Assessments Section */}
            <section className="bg-white shadow-sm rounded-xl p-5 mb-6">
              <h2 className="text-lg font-bold mb-4 text-gray-800 flex items-center">
                <BookOpen size={18} className="mr-2 text-blue-600" />
                Recent Assessments
              </h2>
              
              {performanceData.assessments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {performanceData.assessments.slice(0, 3).map((assessment, index) => {
                        // Calculate percentage
                        const percentage = assessment.totalMarks && assessment.obtainedMarks 
                          ? Math.round((assessment.obtainedMarks / assessment.totalMarks) * 100) 
                          : null;
                        
                        // Determine status
                        let status = 'Pending';
                        let statusColor = 'bg-yellow-100 text-yellow-800';
                        
                        if (assessment.completionStatus === 'completed' || assessment.obtainedMarks !== undefined) {
                          status = 'Completed';
                          statusColor = 'bg-green-100 text-green-800';
                        } else if (assessment.dueDate && new Date(assessment.dueDate) < new Date()) {
                          status = 'Overdue';
                          statusColor = 'bg-red-100 text-red-800';
                        }
                        
                        return (
                          <tr key={index}>
                            <td className="px-4 py-4 text-sm text-gray-900">{assessment.title}</td>
                            <td className="px-4 py-4 text-sm text-gray-900">{assessment.subject}</td>
                            <td className="px-4 py-4 text-sm text-gray-900">{assessment.assessmentType}</td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {assessment.dueDate ? new Date(assessment.dueDate).toLocaleDateString() : 'N/A'}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {assessment.obtainedMarks !== undefined 
                                ? `${assessment.obtainedMarks}/${assessment.totalMarks} ${percentage !== null ? `(${percentage}%)` : ''}`
                                : 'N/A'
                              }
                            </td>
                            <td className="px-4 py-4 text-sm">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}>
                                {status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No assessment data available
                </div>
              )}
              
              <div className="mt-4 text-right">
                <button 
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  onClick={() => navigate('/student/assessments')}
                >
                  View All Assessments →
                </button>
              </div>
            </section>

            {/* School Calendar */}
            <section className="bg-white shadow-sm rounded-xl p-5">
              <h2 className="text-lg font-bold mb-4 text-gray-800 flex items-center">
                <CalendarIcon size={18} className="mr-2 text-blue-600" />
                Calendar
              </h2>
              <div>
                <h3 className="text-md font-medium mb-4 text-gray-700">
                  {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h3>
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {daysOfWeek.map((day, index) => (
                    <div key={index} className="text-center text-xs font-medium text-gray-500">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center">
                  {calendar.map((day, i) => {
                    // Highlight days with assessments
                    const hasAssessment = performanceData.assessments.some(a => 
                      a.dueDate && 
                      new Date(a.dueDate).getDate() === day &&
                      new Date(a.dueDate).getMonth() === currentDate.getMonth()
                    );
                    
                    return (
                      <div
                        key={i}
                        className={`p-2 rounded-lg text-sm ${
                          day === null 
                            ? 'text-gray-300' 
                            : day === currentDate.getDate() 
                              ? 'bg-blue-600 text-white font-medium' 
                              : hasAssessment
                                ? 'bg-yellow-100 text-yellow-800 font-medium'
                                : 'bg-gray-50 hover:bg-blue-50 text-gray-700'
                        }`}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;