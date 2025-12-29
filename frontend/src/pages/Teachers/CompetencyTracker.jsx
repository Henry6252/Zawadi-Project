import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { X, TrendingUp, Award, CheckCircle, AlertCircle } from 'lucide-react';

// Sample data structure
const COMPETENCY_LEVELS = {
  EE: { label: 'Exceeds Expectation', color: 'bg-green-500', textColor: 'text-green-700', bgLight: 'bg-green-50', value: 4 },
  ME: { label: 'Meets Expectation', color: 'bg-blue-500', textColor: 'text-blue-700', bgLight: 'bg-blue-50', value: 3 },
  AE: { label: 'Approaching Expectation', color: 'bg-yellow-500', textColor: 'text-yellow-700', bgLight: 'bg-yellow-50', value: 2 },
  BE: { label: 'Below Expectation', color: 'bg-red-500', textColor: 'text-red-700', bgLight: 'bg-red-50', value: 1 }
};

const CLASSES = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'];
const SUBJECTS = ['Mathematics', 'English', 'Science', 'Social Studies', 'CRE'];
const TERMS = ['Term 1', 'Term 2', 'Term 3'];

// Sample learners data
const generateLearners = () => [
  { id: 1, name: 'Amina Wanjiru', admissionNo: 'CBC001' },
  { id: 2, name: 'Brian Omondi', admissionNo: 'CBC002' },
  { id: 3, name: 'Catherine Muthoni', admissionNo: 'CBC003' },
  { id: 4, name: 'David Kamau', admissionNo: 'CBC004' },
  { id: 5, name: 'Eva Akinyi', admissionNo: 'CBC005' },
  { id: 6, name: 'Felix Kipchoge', admissionNo: 'CBC006' },
  { id: 7, name: 'Grace Njeri', admissionNo: 'CBC007' },
  { id: 8, name: 'Hassan Mohamed', admissionNo: 'CBC008' }
];

// Sample competencies for Mathematics
const COMPETENCIES = [
  'Number Sense',
  'Problem Solving',
  'Mathematical Reasoning',
  'Communication',
  'Application',
  'Critical Thinking'
];

// Generate sample competency data
const generateCompetencyData = () => {
  const data = {};
  generateLearners().forEach(learner => {
    data[learner.id] = {};
    COMPETENCIES.forEach(comp => {
      const levels = ['EE', 'ME', 'AE', 'BE'];
      data[learner.id][comp] = {
        currentLevel: levels[Math.floor(Math.random() * levels.length)],
        evidenceCount: Math.floor(Math.random() * 8) + 1,
        termProgress: {
          'Term 1': levels[Math.floor(Math.random() * levels.length)],
          'Term 2': levels[Math.floor(Math.random() * levels.length)],
          'Term 3': levels[Math.floor(Math.random() * levels.length)]
        }
      };
    });
  });
  return data;
};

const CompetencyTracker = () => {
  const [selectedClass, setSelectedClass] = useState('Grade 4');
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [learners] = useState(generateLearners());
  const [competencyData] = useState(generateCompetencyData());
  const [selectedLearner, setSelectedLearner] = useState(null);
  const [filterCompetency, setFilterCompetency] = useState('All');

  const getLearnerOverallLevel = (learnerId) => {
    const levels = COMPETENCIES.map(comp => COMPETENCY_LEVELS[competencyData[learnerId][comp].currentLevel].value);
    const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
    if (avg >= 3.5) return 'EE';
    if (avg >= 2.5) return 'ME';
    if (avg >= 1.5) return 'AE';
    return 'BE';
  };

  const getChartData = (learnerId) => {
    return COMPETENCIES.map(comp => ({
      competency: comp.split(' ')[0],
      level: COMPETENCY_LEVELS[competencyData[learnerId][comp].currentLevel].value,
      evidence: competencyData[learnerId][comp].evidenceCount
    }));
  };

  const getRadarData = (learnerId) => {
    return COMPETENCIES.map(comp => ({
      competency: comp.split(' ').slice(0, 2).join(' '),
      value: COMPETENCY_LEVELS[competencyData[learnerId][comp].currentLevel].value
    }));
  };

  const getTermProgressData = (learnerId) => {
    return TERMS.map(term => {
      const levels = COMPETENCIES.map(comp => 
        COMPETENCY_LEVELS[competencyData[learnerId][comp].termProgress[term]].value
      );
      const avg = levels.reduce((a, b) => a + b, 0) / levels.length;
      return { term, average: avg.toFixed(1) };
    });
  };

  const CompetencyBadge = ({ level, small }) => {
    const config = COMPETENCY_LEVELS[level];
    return (
      <span className={`${small ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'} ${config.color} text-white rounded-full font-medium inline-block`}>
        {small ? level : config.label}
      </span>
    );
  };

  const LearnerDetailModal = ({ learner, onClose }) => {
    const learnerData = competencyData[learner.id];
    const overallLevel = getLearnerOverallLevel(learner.id);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b p-4 md:p-6 flex justify-between items-start">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">{learner.name}</h2>
              <p className="text-sm md:text-base text-gray-600">Admission No: {learner.admissionNo}</p>
              <div className="mt-2 flex items-center gap-3 flex-wrap">
                <span className="text-sm text-gray-600">Overall Performance:</span>
                <CompetencyBadge level={overallLevel} />
              </div>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 p-1">
              <X size={24} />
            </button>
          </div>

          <div className="p-4 md:p-6 space-y-6">
            {/* Term Progress */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingUp size={20} className="text-blue-600" />
                Progress Over Terms
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={getTermProgressData(learner.id)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="term" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 4]} ticks={[1, 2, 3, 4]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="average" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Radar Chart */}
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-gray-50 rounded-lg p-4 md:p-6">
                <h3 className="text-base md:text-lg font-semibold mb-4">Competency Profile</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={getRadarData(learner.id)}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="competency" tick={{ fontSize: 10 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 4]} tick={{ fontSize: 10 }} />
                    <Radar name="Level" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 md:p-6">
                <h3 className="text-base md:text-lg font-semibold mb-4">Evidence Summary</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={getChartData(learner.id)} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tick={{ fontSize: 10 }} />
                    <YAxis dataKey="competency" type="category" width={60} tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Bar dataKey="evidence" fill="#10b981" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Detailed Competencies */}
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-4 flex items-center gap-2">
                <Award size={20} className="text-purple-600" />
                Detailed Competency Breakdown
              </h3>
              <div className="space-y-3">
                {COMPETENCIES.map(comp => {
                  const data = learnerData[comp];
                  const level = COMPETENCY_LEVELS[data.currentLevel];
                  return (
                    <div key={comp} className={`${level.bgLight} border border-gray-200 rounded-lg p-3 md:p-4`}>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                        <h4 className="font-semibold text-gray-900 text-sm md:text-base">{comp}</h4>
                        <CompetencyBadge level={data.currentLevel} small />
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs md:text-sm">
                        <div className="flex items-center gap-2">
                          <CheckCircle size={16} className="text-green-600" />
                          <span className="text-gray-600">Evidence: <strong>{data.evidenceCount}</strong></span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {TERMS.map(term => (
                            <div key={term} className="flex items-center gap-1">
                              <span className="text-gray-500 text-xs">{term}:</span>
                              <span className={`px-2 py-0.5 rounded text-xs font-medium ${COMPETENCY_LEVELS[data.termProgress[term]].color} text-white`}>
                                {data.termProgress[term]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const filteredLearners = learners;

  return (
    <div className="min-h-screen bg-gray-50 lg:ml-64">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 mt-16 lg:mt-0">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">CBC Competency Tracker</h1>
          
          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 md:gap-4">
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Class</label>
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {CLASSES.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>
            
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select 
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {SUBJECTS.map(subj => (
                  <option key={subj} value={subj}>{subj}</option>
                ))}
              </select>
            </div>

            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">Filter by Competency</label>
              <select 
                value={filterCompetency}
                onChange={(e) => setFilterCompetency(e.target.value)}
                className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Competencies</option>
                {COMPETENCIES.map(comp => (
                  <option key={comp} value={comp}>{comp}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 md:py-6">
        {/* Legend */}
        <div className="bg-white rounded-lg shadow-sm p-3 md:p-4 mb-4 md:mb-6">
          <h3 className="text-xs md:text-sm font-semibold text-gray-700 mb-2 md:mb-3">Competency Levels</h3>
          <div className="flex flex-wrap gap-2 md:gap-4">
            {Object.entries(COMPETENCY_LEVELS).map(([key, config]) => (
              <div key={key} className="flex items-center gap-2">
                <div className={`w-3 h-3 md:w-4 md:h-4 rounded ${config.color}`}></div>
                <span className="text-xs md:text-sm text-gray-700">{config.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Learners Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-4 md:mb-6">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-900 sticky left-0 bg-gray-50 z-10">Learner</th>
                  <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">Adm. No</th>
                  {COMPETENCIES.map(comp => (
                    <th key={comp} className="px-2 md:px-4 py-3 md:py-4 text-center text-xs md:text-sm font-semibold text-gray-900">
                      <div className="leading-tight">
                        {comp.split(' ').map((word, i) => (
                          <div key={i}>{word}</div>
                        ))}
                      </div>
                    </th>
                  ))}
                  <th className="px-3 md:px-6 py-3 md:py-4 text-center text-xs md:text-sm font-semibold text-gray-900">Overall</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredLearners.map(learner => {
                  const overallLevel = getLearnerOverallLevel(learner.id);
                  return (
                    <tr 
                      key={learner.id}
                      onClick={() => setSelectedLearner(learner)}
                      className="hover:bg-blue-50 cursor-pointer transition-colors"
                    >
                      <td className="px-3 md:px-6 py-3 md:py-4 sticky left-0 bg-white hover:bg-blue-50 z-10">
                        <div className="font-medium text-gray-900 text-xs md:text-sm">{learner.name}</div>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 text-gray-600 text-xs md:text-sm">{learner.admissionNo}</td>
                      {COMPETENCIES.map(comp => {
                        const data = competencyData[learner.id][comp];
                        const level = COMPETENCY_LEVELS[data.currentLevel];
                        return (
                          <td key={comp} className="px-2 md:px-4 py-3 md:py-4">
                            <div className="flex flex-col items-center gap-1">
                              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${level.color} flex items-center justify-center text-white font-bold text-xs md:text-sm`}>
                                {data.currentLevel}
                              </div>
                              <span className="text-xs text-gray-500">{data.evidenceCount} ev.</span>
                            </div>
                          </td>
                        );
                      })}
                      <td className="px-3 md:px-6 py-3 md:py-4 text-center">
                        <CompetencyBadge level={overallLevel} small />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {Object.entries(COMPETENCY_LEVELS).map(([key, config]) => {
            const count = learners.filter(l => getLearnerOverallLevel(l.id) === key).length;
            return (
              <div key={key} className={`${config.bgLight} border border-gray-200 rounded-lg p-3 md:p-4`}>
                <div className={`text-xs md:text-sm font-medium ${config.textColor} mb-1`}>{config.label}</div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900">{count}</div>
                <div className="text-xs text-gray-500 mt-1">learners</div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedLearner && (
        <LearnerDetailModal 
          learner={selectedLearner}
          onClose={() => setSelectedLearner(null)}
        />
      )}
    </div>
  );
};

export default CompetencyTracker;