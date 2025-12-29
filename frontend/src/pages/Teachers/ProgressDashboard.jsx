import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, Users, BookOpen } from 'lucide-react';

const ProgressDashboard = () => {
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedTerm, setSelectedTerm] = useState('term2');
  const [selectedGrade, setSelectedGrade] = useState('grade5');
  const [selectedLearner, setSelectedLearner] = useState(null);

  // Sample data
  const grades = [
    { id: 'grade1', name: 'Grade 1' },
    { id: 'grade2', name: 'Grade 2' },
    { id: 'grade3', name: 'Grade 3' },
    { id: 'grade4', name: 'Grade 4' },
    { id: 'grade5', name: 'Grade 5' },
    { id: 'grade6', name: 'Grade 6' },
    { id: 'grade7', name: 'Grade 7' },
    { id: 'grade8', name: 'Grade 8' },
    { id: 'grade9', name: 'Grade 9' }
  ];

  const subjects = ['all', 'Mathematics', 'English', 'Science', 'Social Studies'];
  
  const terms = [
    { id: 'term1', name: 'Term 1' },
    { id: 'term2', name: 'Term 2' },
    { id: 'term3', name: 'Term 3' }
  ];

  // Data varies by grade
  const gradeData = {
    grade1: {
      className: 'Grade 1 Red',
      totalLearners: 28,
      averageProgress: 72,
      onTrack: 21,
      needsSupport: 7
    },
    grade2: {
      className: 'Grade 2 Green',
      totalLearners: 30,
      averageProgress: 75,
      onTrack: 23,
      needsSupport: 7
    },
    grade3: {
      className: 'Grade 3 Yellow',
      totalLearners: 29,
      averageProgress: 76,
      onTrack: 22,
      needsSupport: 7
    },
    grade4: {
      className: 'Grade 4 Purple',
      totalLearners: 31,
      averageProgress: 77,
      onTrack: 24,
      needsSupport: 7
    },
    grade5: {
      className: 'Grade 5 Blue',
      totalLearners: 32,
      averageProgress: 78,
      onTrack: 24,
      needsSupport: 8
    },
    grade6: {
      className: 'Grade 6 Orange',
      totalLearners: 30,
      averageProgress: 80,
      onTrack: 25,
      needsSupport: 5
    },
    grade7: {
      className: 'Grade 7 Pink',
      totalLearners: 33,
      averageProgress: 81,
      onTrack: 27,
      needsSupport: 6
    },
    grade8: {
      className: 'Grade 8 Teal',
      totalLearners: 34,
      averageProgress: 82,
      onTrack: 28,
      needsSupport: 6
    },
    grade9: {
      className: 'Grade 9 Indigo',
      totalLearners: 32,
      averageProgress: 83,
      onTrack: 27,
      needsSupport: 5
    }
  };

  const currentGradeData = gradeData[selectedGrade];

  const classSummary = {
    totalLearners: currentGradeData.totalLearners,
    averageProgress: currentGradeData.averageProgress,
    onTrack: currentGradeData.onTrack,
    needsSupport: currentGradeData.needsSupport,
    competencyCoverage: 85
  };

  const competencyData = [
    { name: 'Communication', percentage: 92 },
    { name: 'Creativity', percentage: 78 },
    { name: 'Critical Thinking', percentage: 85 },
    { name: 'Collaboration', percentage: 88 },
    { name: 'Citizenship', percentage: 82 },
    { name: 'Digital Literacy', percentage: 75 }
  ];

  const trendData = [
    { week: 'Week 1', average: 65, top: 85, bottom: 45 },
    { week: 'Week 2', average: 68, top: 87, bottom: 48 },
    { week: 'Week 3', average: 72, top: 89, bottom: 52 },
    { week: 'Week 4', average: 75, top: 91, bottom: 55 },
    { week: 'Week 5', average: 78, top: 93, bottom: 58 }
  ];

  const learnersNeedingSupport = [
    { id: 1, name: 'Amani Wanjiru', progress: 58, trend: 'improving', areas: ['Critical Thinking', 'Digital Literacy'] },
    { id: 2, name: 'Brian Omondi', progress: 62, trend: 'stable', areas: ['Communication', 'Creativity'] },
    { id: 3, name: 'Chiamaka Njeri', progress: 55, trend: 'declining', areas: ['Collaboration', 'Citizenship'] },
    { id: 4, name: 'David Kimani', progress: 60, trend: 'improving', areas: ['Mathematics', 'Science'] },
    { id: 5, name: 'Faith Achieng', progress: 64, trend: 'stable', areas: ['Critical Thinking'] },
    { id: 6, name: 'George Mwangi', progress: 57, trend: 'declining', areas: ['Digital Literacy', 'Communication'] },
    { id: 7, name: 'Hannah Awino', progress: 61, trend: 'improving', areas: ['Creativity'] },
    { id: 8, name: 'Ian Otieno', progress: 59, trend: 'stable', areas: ['Collaboration', 'Critical Thinking'] }
  ];

  const progressDistribution = [
    { name: 'Exceeding (80-100%)', value: 12, color: '#10b981' },
    { name: 'Meeting (65-79%)', value: 12, color: '#3b82f6' },
    { name: 'Approaching (50-64%)', value: 6, color: '#f59e0b' },
    { name: 'Below (0-49%)', value: 2, color: '#ef4444' }
  ];

  const StatCard = ({ icon: Icon, label, value, trend, color }) => (
    <div className="bg-white rounded-lg shadow p-4 sm:p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs sm:text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900">{value}</p>
          {trend && (
            <div className="flex items-center mt-2">
              {trend > 0 ? (
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 mr-1" />
              )}
              <span className={`text-xs sm:text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {Math.abs(trend)}% from last term
              </span>
            </div>
          )}
        </div>
        <div className={`p-2 sm:p-3 rounded-lg ${color}`}>
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 lg:ml-64">
      <div className="p-4 sm:p-6 lg:p-8 pt-16 lg:pt-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Progress Report Dashboard</h1>
            <p className="text-sm sm:text-base text-gray-600">{currentGradeData.className} - Competency Based Curriculum</p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Grade</label>
              <select 
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {grades.map(grade => (
                  <option key={grade.id} value={grade.id}>{grade.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <select 
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {subjects.map(subject => (
                  <option key={subject} value={subject}>
                    {subject === 'all' ? 'All Subjects' : subject}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Term</label>
              <select 
                value={selectedTerm}
                onChange={(e) => setSelectedTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {terms.map(term => (
                  <option key={term.id} value={term.id}>{term.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <StatCard 
              icon={Users}
              label="Total Learners"
              value={classSummary.totalLearners}
              color="bg-blue-500"
            />
            <StatCard 
              icon={CheckCircle}
              label="Average Progress"
              value={`${classSummary.averageProgress}%`}
              trend={5}
              color="bg-green-500"
            />
            <StatCard 
              icon={TrendingUp}
              label="On Track"
              value={classSummary.onTrack}
              color="bg-purple-500"
            />
            <StatCard 
              icon={AlertCircle}
              label="Need Support"
              value={classSummary.needsSupport}
              color="bg-orange-500"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {/* Learner Improvement Trends */}
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Learner Improvement Trends</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="average" stroke="#3b82f6" strokeWidth={2} name="Class Average" />
                  <Line type="monotone" dataKey="top" stroke="#10b981" strokeWidth={2} name="Top Performers" />
                  <Line type="monotone" dataKey="bottom" stroke="#f59e0b" strokeWidth={2} name="Need Support" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Progress Distribution */}
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Progress Distribution</h2>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={progressDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {progressDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Competency Coverage */}
          <div className="bg-white rounded-lg shadow p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">Competency Coverage</h2>
              <span className="text-xl sm:text-2xl font-bold text-blue-600">{classSummary.competencyCoverage}%</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={competencyData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="percentage" fill="#3b82f6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Learners Needing Support */}
          <div className="bg-white rounded-lg shadow p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mr-2" />
              Learners Needing Support
            </h2>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <div className="inline-block min-w-full align-middle">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-xs sm:text-sm font-medium text-gray-600">Learner Name</th>
                      <th className="text-center py-3 px-4 text-xs sm:text-sm font-medium text-gray-600">Progress</th>
                      <th className="text-center py-3 px-4 text-xs sm:text-sm font-medium text-gray-600 hidden sm:table-cell">Trend</th>
                      <th className="text-left py-3 px-4 text-xs sm:text-sm font-medium text-gray-600 hidden md:table-cell">Areas of Focus</th>
                      <th className="text-center py-3 px-4 text-xs sm:text-sm font-medium text-gray-600">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {learnersNeedingSupport.map((learner) => (
                      <tr key={learner.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-xs sm:text-sm text-gray-900">{learner.name}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-block px-2 sm:px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs sm:text-sm font-medium">
                            {learner.progress}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center hidden sm:table-cell">
                          {learner.trend === 'improving' && (
                            <span className="inline-flex items-center text-green-600 text-xs sm:text-sm">
                              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1" /> Improving
                            </span>
                          )}
                          {learner.trend === 'stable' && (
                            <span className="inline-flex items-center text-blue-600 text-xs sm:text-sm">
                              <span className="w-3 h-0.5 bg-blue-600 mr-1"></span> Stable
                            </span>
                          )}
                          {learner.trend === 'declining' && (
                            <span className="inline-flex items-center text-red-600 text-xs sm:text-sm">
                              <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 mr-1" /> Declining
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-xs sm:text-sm text-gray-600 hidden md:table-cell">
                          <div className="flex flex-wrap gap-1">
                            {learner.areas.map((area, idx) => (
                              <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                                {area}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <button 
                            onClick={() => setSelectedLearner(learner)}
                            className="px-2 sm:px-4 py-1 bg-blue-500 text-white rounded-lg text-xs sm:text-sm hover:bg-blue-600 transition-colors"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Learner Detail Modal */}
          {selectedLearner && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-4 sm:p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{selectedLearner.name}</h3>
                      <p className="text-sm sm:text-base text-gray-600">Detailed Progress Report - {currentGradeData.className}</p>
                    </div>
                    <button 
                      onClick={() => setSelectedLearner(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-xs sm:text-sm text-gray-600 mb-1">Overall Progress</p>
                        <p className="text-2xl sm:text-3xl font-bold text-blue-600">{selectedLearner.progress}%</p>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-4">
                        <p className="text-xs sm:text-sm text-gray-600 mb-1">Trend</p>
                        <p className="text-lg sm:text-xl font-bold text-purple-600 capitalize">{selectedLearner.trend}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3">Areas Requiring Support</h4>
                      <div className="space-y-2">
                        {selectedLearner.areas.map((area, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="text-xs sm:text-sm text-gray-700">{area}</span>
                            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3">Recommended Actions</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-gray-700">Schedule one-on-one remedial sessions</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-gray-700">Provide additional learning resources</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-gray-700">Engage parent/guardian for home support</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-gray-700">Consider peer-learning partnerships</span>
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors">
                        Create Support Plan
                      </button>
                      <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                        Contact Parent
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;
