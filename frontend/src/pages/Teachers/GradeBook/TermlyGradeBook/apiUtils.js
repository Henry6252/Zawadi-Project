import axios from 'axios';

/**
 * Fetch all classes from the API
 * @returns {Promise} Promise containing class data
 */
export const fetchClasses = async () => {
  try {
    const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching classes:', error);
    throw error;
  }
};

/**
 * Fetch students based on class ID
 * @param {string} classId - The ID of the class
 * @returns {Promise} Promise containing student data
 */
export const fetchStudents = async (classId) => {
  try {
    const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students-by-class`, {
      params: { class_id: classId },
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching students:', error);
    throw error;
  }
};

/**
 * Submit gradebook data to the API
 * @param {Object} gradebookData - The formatted gradebook data
 * @returns {Promise} Promise containing the API response
 */
export const submitGradebookData = async (gradebookData) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_REACT_APP_API_URL}/api/termly-gradebook-reports`,
      gradebookData,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error submitting grade book data:', error);
    throw error;
  }
};

/**
 * Fetch all termly reports from the API
 * @param {string} term - Optional term filter (Term 1, Term 2, Term 3)
 * @returns {Promise} Promise containing report data
 */
export const fetchTermlyReports = async (term = null) => {
  try {
    const params = term ? { term } : {};
    const response = await axios.get(
      `${import.meta.env.VITE_REACT_APP_API_URL}/api/termly-gradebook-reports`,
      {
        params,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching termly reports:', error);
    throw error;
  }
};

/**
 * Delete a termly report
 * @param {string} reportId - The ID of the report to delete
 * @returns {Promise} Promise containing the API response
 */
export const deleteTermlyReport = async (reportId) => {
  try {
    const response = await axios.delete(
      `${import.meta.env.VITE_REACT_APP_API_URL}/api/termly-gradebook-reports/${reportId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error deleting termly report:', error);
    throw error;
  }
};

/**
 * Update a termly report
 * @param {string} reportId - The ID of the report to update
 * @param {Object} updateData - The data to update
 * @returns {Promise} Promise containing the API response
 */
export const updateTermlyReport = async (reportId, updateData) => {
  try {
    const response = await axios.put(
      `${import.meta.env.VITE_REACT_APP_API_URL}/api/termly-gradebook-reports/${reportId}`,
      updateData,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error updating termly report:', error);
    throw error;
  }
};