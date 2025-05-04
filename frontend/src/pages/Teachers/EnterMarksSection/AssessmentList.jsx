import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { 
  FaFilter, 
  FaTimes, 
  FaEdit, 
  FaTrash, 
  FaSearch,
  FaExclamationTriangle,
  FaSortAmountDown,
  FaSortAmountUp,
  FaClipboardList
} from 'react-icons/fa';

const AssessmentList = ({
  enteredMarks,
  assessmentType,
  loadingAssessments,
  handleEditAssessment,
  fetchAssessments,
  filters,
  setFilters,
  filterOpen,
  setFilterOpen,
  filterMenuRef,
  handleClearFilters,
  classes,
  subjects,
  selectedStudent
}) => {
  // States for sorting
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [localSearch, setLocalSearch] = useState('');

  // Function to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Handle sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Handle delete assessment
  const handleDeleteAssessment = async (id) => {
    if (window.confirm("Are you sure you want to delete this assessment record?")) {
      try {
        await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/entered-marks/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        
        toast.success('Assessment deleted successfully!');
        fetchAssessments();
      } catch (error) {
        console.error('Error deleting assessment:', error);
        toast.error('Failed to delete assessment');
      }
    }
  };

  // Apply sorting to marks
  const sortedMarks = [...enteredMarks].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];
    
    // Handle special cases
    if (sortField === 'createdAt') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    } else if (sortField === 'performance') {
      // Sort by performance level
      const levels = {
        'Excellent': 4,
        'Meets Expectation': 3,
        'Average': 2,
        'Below Average': 1
      };
      aValue = levels[a.performanceLevel] || 0;
      bValue = levels[b.performanceLevel] || 0;
    }
    
    // Apply sorting order
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Filter marks by local search
  const filteredMarks = sortedMarks.filter(mark => {
    if (!localSearch) return true;
    
    const searchLower = localSearch.toLowerCase();
    return (
      mark.studentName.toLowerCase().includes(searchLower) ||
      mark.subject.toLowerCase().includes(searchLower) ||
      mark.topic.toLowerCase().includes(searchLower) ||
      mark.subtopic.toLowerCase().includes(searchLower) ||
      mark.performanceLevel.toLowerCase().includes(searchLower)
    );
  });

  // Filter marks by selected student
  const finalMarks = selectedStudent 
    ? filteredMarks.filter(mark => mark.admissionNumber === selectedStudent.id)
    : filteredMarks;

  // Get badge color based on performance level
  const getPerformanceBadgeColor = (level) => {
    switch(level) {
      case 'Excellent': return 'bg-green-100 text-green-800';
      case 'Meets Expectation': return 'bg-blue-100 text-blue-800';
      case 'Average': return 'bg-yellow-100 text-yellow-800';
      case 'Below Average': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center">
          <FaClipboardList className="mr-2 text-blue-600" />
          {assessmentType} Assessment Records {selectedStudent && `- ${selectedStudent.name}`}
        </h2>
        
        <div className="flex items-center mt-2 sm:mt-0 space-x-2">
          {/* Local Search */}
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search records..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-9 p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-auto"
            />
          </div>
          
          {/* Filter Button */}
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`p-2 rounded-lg text-sm font-medium flex items-center transition-all ${
              Object.values(filters).some(val => val !== '')
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FaFilter className="mr-1" />
            Filter
            {Object.values(filters).some(val => val !== '') && (
              <span className="ml-1 bg-white text-blue-600 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {Object.values(filters).filter(val => val !== '').length}
              </span>
            )}
          </button>
        </div>
      </div>
      
      {/* Filter Menu */}
      {filterOpen && (
        <div 
          ref={filterMenuRef}
          className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-800">Filter Records</h3>
            <button 
              onClick={() => setFilterOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <FaTimes />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* Grade Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Grade
              </label>
              <select
                value={filters.grade}
                onChange={(e) => setFilters({...filters, grade: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="">All Grades</option>
                {classes.map(classItem => (
                  <option key={classItem.id} value={classItem.id}>
                    {classItem.grade}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Subject Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <select
                value={filters.subject}
                onChange={(e) => setFilters({...filters, subject: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="">All Subjects</option>
                {subjects.map((subject, index) => (
                  <option key={index} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Performance Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Performance
              </label>
              <select
                value={filters.performance}
                onChange={(e) => setFilters({...filters, performance: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="">All Performance Levels</option>
                <option value="Excellent">Excellent</option>
                <option value="Meets Expectation">Meets Expectation</option>
                <option value="Average">Average</option>
                <option value="Below Average">Below Average</option>
              </select>
            </div>
            
            {/* Date Range Filters */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({...filters, startDate: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({...filters, endDate: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              />
            </div>
          </div>
          
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      )}
      
      {/* Results Table */}
      {loadingAssessments ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
          <p className="mt-3 text-gray-600">Loading assessments...</p>
        </div>
      ) : finalMarks.length === 0 ? (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <FaExclamationTriangle className="mx-auto text-gray-400 text-4xl mb-3" />
          <p className="text-gray-700 mb-2 font-medium">No assessment records found</p>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            {localSearch || Object.values(filters).some(val => val !== '') 
              ? "Try adjusting your search or filters to find more results"
              : `No ${assessmentType.toLowerCase()} assessment records have been added yet`}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {!selectedStudent && (
                  <th 
                    scope="col" 
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort('studentName')}
                  >
                    <div className="flex items-center">
                      Student
                      {sortField === 'studentName' && (
                        sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                      )}
                    </div>
                  </th>
                )}
                <th 
                  scope="col" 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('subject')}
                >
                  <div className="flex items-center">
                    Subject
                    {sortField === 'subject' && (
                      sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  scope="col" 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('topic')}
                >
                  <div className="flex items-center">
                    Topic/Subtopic
                    {sortField === 'topic' && (
                      sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  scope="col" 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('correctAnswers')}
                >
                  <div className="flex items-center">
                    Score
                    {sortField === 'correctAnswers' && (
                      sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  scope="col" 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('performance')}
                >
                  <div className="flex items-center">
                    Performance
                    {sortField === 'performance' && (
                      sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  scope="col" 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('createdAt')}
                >
                  <div className="flex items-center">
                    Date
                    {sortField === 'createdAt' && (
                      sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                    )}
                  </div>
                </th>
                <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {finalMarks.map((mark) => (
                <tr key={mark.id} className="hover:bg-gray-50">
                  {!selectedStudent && (
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{mark.studentName}</div>
                      <div className="text-xs text-gray-500">ID: {mark.admissionNumber}</div>
                    </td>
                  )}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{mark.subject}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-gray-900">{mark.topic}</div>
                    <div className="text-xs text-gray-500">{mark.subtopic}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{mark.correctAnswers}/{mark.totalAnswers}</div>
                    <div className="text-xs text-gray-500">
                      {((mark.correctAnswers / mark.totalAnswers) * 100).toFixed(1)}%
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${getPerformanceBadgeColor(mark.performanceLevel)}`}>
                      {mark.performanceLevel}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatDate(mark.createdAt)}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEditAssessment(mark)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeleteAssessment(mark.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AssessmentList;