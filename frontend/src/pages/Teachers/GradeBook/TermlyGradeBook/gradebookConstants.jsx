// CBC compliant subjects
export const CBC_SUBJECTS = [
  "English",
  "Kiswahili",
  "Mathematics",
  "Science and Technology",
  "Social Studies",
  "Creative Arts",
  "Physical and Health Education",
  "Religious Education (CRE/IRE/HRE)",
  "Agriculture",
  "Home Science",
  "Music",
  "Art and Craft",
  "Indigenous Languages"
];

// Predefined competency areas
export const COMPETENCY_AREAS = [
  "Reading and Comprehension",
  "Writing Skills",
  "Oral Communication",
  "Listening Skills",
  "Critical Thinking",
  "Problem Solving",
  "Creativity",
  "Collaboration",
  "Digital Literacy",
  "Self-efficacy",
  "Numerical Skills",
  "Analytical Skills",
  "Research Skills",
  "Practical Skills",
  "Leadership Skills",
  "Other (Custom)"
];

// Social skills options
export const SOCIAL_SKILLS_OPTIONS = [
  "Excellent interpersonal relations with peers",
  "Good at collaborative work",
  "Shows leadership qualities",
  "Respects other students' views",
  "Participates actively in group activities",
  "Helps others when needed",
  "Needs improvement in group participation",
  "Should work on communication with peers",
  "Other (Custom)"
];

// Behavior options
export const BEHAVIOR_OPTIONS = [
  "Exemplary behavior and discipline",
  "Well-behaved and follows school rules",
  "Good behavior with occasional lapses",
  "Respectful to teachers and staff",
  "Needs improvement in classroom behavior",
  "Has shown improvement in discipline",
  "Should work on self-control",
  "Other (Custom)"
];

// Grade options
export const GRADE_OPTIONS = [
  { value: "A", label: "A - Excellent" },
  { value: "B", label: "B - Very Good" },
  { value: "C", label: "C - Good" },
  { value: "D", label: "D - Satisfactory" },
  { value: "E", label: "E - Need Improvement" },
  { value: "F", label: "F - Unsatisfactory" }
];

// Comment options
export const COMMENT_OPTIONS = [
  "Demonstrates exceptional understanding of the subject matter",
  "Shows strong grasp of concepts and application",
  "Good understanding of most concepts",
  "Satisfactory performance with room for improvement",
  "Needs additional support in this area",
  "Should focus more on this subject",
  "Has shown improvement over the term",
  "Other (Custom)"
];

// Academic years options
export const ACADEMIC_YEARS = [
  new Date().getFullYear().toString(),
  (new Date().getFullYear() - 1).toString(),
  (new Date().getFullYear() - 2).toString(),
  (new Date().getFullYear() - 3).toString(),
  (new Date().getFullYear() - 4).toString(),
  "Other (Custom)"
];

// Functions for calculating grades and formatting
export const calculateAverageGrade = (subjects) => {
  let totalGradePoints = 0;
  let gradeCount = 0;
  
  subjects.forEach(subject => {
    subject.competencies.forEach(comp => {
      if (comp.grade) {
        // Convert letter grade to grade points
        switch(comp.grade) {
          case 'A': totalGradePoints += 5; break;
          case 'B': totalGradePoints += 4; break;
          case 'C': totalGradePoints += 3; break;
          case 'D': totalGradePoints += 2; break;
          case 'E': totalGradePoints += 1; break;
          case 'F': totalGradePoints += 0; break;
        }
        gradeCount++;
      }
    });
  });
  
  if (gradeCount === 0) return 'N/A';
  
  const averagePoints = totalGradePoints / gradeCount;
  
  // Convert average points back to letter grade
  if (averagePoints >= 4.5) return 'A';
  if (averagePoints >= 3.5) return 'B';
  if (averagePoints >= 2.5) return 'C';
  if (averagePoints >= 1.5) return 'D';
  if (averagePoints >= 0.5) return 'E';
  return 'F';
};

// Format term from "First Term" to "Term 1" format
export const formatTerm = (term) => {
  switch(term) {
    case 'First Term': 
      return 'Term 1';
    case 'Second Term': 
      return 'Term 2';
    case 'Third Term': 
      return 'Term 3';
    default: 
      return term;
  }
};