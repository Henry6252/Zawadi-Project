import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from '../src/components/Home/Home.jsx';
import ChooseUser from '../src/components/ChooseUser';
import ProtectedRoute from './auth/ProtectedRoute.jsx';
import Register from './auth/SuperAdmin/SuperAdminRegister.jsx';
import Login from './auth/SuperAdmin/SuperAdminSigin.jsx';
import AdminSignIn from '../src/auth/Admin/AdminSignIn.jsx';
import ParentSignIn from './auth/Parent/ParentSignIn.jsx';
import TeacherSignIn from '../src/auth/Teacher/TeacherSignIn.jsx';
import SuperAdminDashboard from './pages/SuperAdminDashboard/SuperAdminDashboard.jsx';
import Classes from '../src/pages/Admin/Classes';
import Teachers from '../src/pages/Admin/Teachers';
import Announcement from '../src/pages/Admin/Announcement';
import SettingsProfile from '../src/pages/Admin/SettingsProfile';
import CurriculumManagement from './pages/Admin/CurriculumManagementSection/CurriculumManagement.jsx';
import Students from './pages/Admin/Students.jsx';
import AllCurriculums from "./pages/Admin/AllCurriculums.jsx";
import StudentAssignments from '../src/pages/Students/Assignments';0
import ProfileSection from '../src/pages/Students/Profile';
import Feedback from './pages/Students/Feedback.jsx';
import Grades from './pages/Students/Grades.jsx';
import LearningMaterials from './pages/Students/LearningMaterials.jsx';
import Attendance from './pages/Students/Attendance.jsx';
import Communication from './pages/Students/Communication.jsx';
import AssignmentSection from '../src/pages/Teachers/Assignments';
import CheckAnnouncementSection from '../src/pages/Teachers/Announcement';
import TeacherProfileSection from '../src/pages/Teachers/Profile';
import CheckAttendanceSection from './pages/Teachers/Attendance.jsx';
import LessonPlans from './pages/Teachers/LessonPlanSection/LessonPlans.jsx';
import Assessments from './pages/Teachers/AssessmentsSection/Assessments.jsx';
import Performance from './pages/Teachers/EnterMarksSection/Performance.jsx';
import AdvancedAnalytics from './pages/SuperAdminDashboard/AdvancedAnalytics.jsx';
import IntergrationOptions from './pages/SuperAdminDashboard/IntergrationOptions.jsx';
import SystemSettings from './pages/SuperAdminDashboard/SystemSettings.jsx';
import UserManagement from './pages/SuperAdminDashboard/UserManagement.jsx';
import AllSchools from './pages/SuperAdminDashboard/AllSchools.jsx';
import AddSchoolForm from './pages/SuperAdminDashboard/AddSchoolForm.jsx';
import AllSchoolsList from './pages/SuperAdminDashboard/AllSchoolsList.jsx';
import EnterMarksSection from './pages/Teachers/EnterMarksSection/EnterMarks.jsx';
import ViewCurriculum from './pages/Teachers/ViewCurriculum.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import TeacherLayout from './components/TeacherLayout.jsx';
import StudentLayout from './components/StudentLayout.jsx';
import TeacherForm from './pages/SuperAdminDashboard/TeacherForm.jsx';
import ParentForm from './pages/SuperAdminDashboard/ParentForm.jsx';
import ViewCurriculumManagement from './pages/Teachers/ViewCurriculumManagement.jsx';
import StudentAssignmentsPage from './pages/Teachers/StudentAssignmentsPage.jsx';
import ManualAssessments from './pages/Teachers/AssessmentsSection/ManualAssessments.jsx';
import AddSummativeAssessment from './pages/SuperAdminDashboard/AddSummativeAssessment.jsx';
import AddFormativeAssessment from './pages/SuperAdminDashboard/AddFormativeAssessment.jsx';
import Resources from './pages/SuperAdminDashboard/Resources/Resources.jsx';
import SuperAssessments from './pages/SuperAdminDashboard/Resources/Assessments.jsx';
import SuperNotes from './pages/SuperAdminDashboard/Resources/Notes.jsx';
import SuperTimetable from './pages/SuperAdminDashboard/Resources/Timetable.jsx';
import SuperLessonPlans from './pages/SuperAdminDashboard/Resources/LessonPlans.jsx';
import StudentMarksPage from './pages/Students/StudentMarksPage.jsx';
import EnterMarksPage from './pages/Teachers/EnterMarksSection/EnterMarksPage.jsx';
import AdminForm from './pages/SuperAdminDashboard/AdminForm.jsx';
import ReportingTime from './pages/Teachers/ReportingTime.jsx';
import AdminViewReportingTime from './pages/Admin/AdminViewReportingTime.jsx';
import AssessmentsResults from './pages/Students/AssessmentsResults.jsx';
import SchoolsAssessments from './pages/SuperAdminDashboard/SchoolsAssessments.jsx';

import SchoolAssessmentClasses from './pages/SuperAdminDashboard/SchoolAssessmentClasses.jsx';
import SchoolAssessmentsStudents from './pages/SuperAdminDashboard/SchoolAssessmentStudents.jsx';

import AllSummativeAssessments from './pages/Teachers/AssessmentsSection/FetchSummativeAssessment.jsx';
import AllFormativAssessments from './pages/Teachers/AssessmentsSection/FetchFormativeAssessment.jsx';
import PerformanceTracking from './pages/Teachers/PerformanceTracking.jsx';
import GradeBooks from './pages/Teachers/GradeBook/YearlyGradeBook/GradeBooks.jsx';
import YearlyReportList from './pages/Teachers/GradeBook/YearlyGradeBook/YearlyReportList.jsx';

import ResourceCenter from './pages/Teachers/ResourceCenter.jsx';

import StudentGradeBook from './pages/Students/StudentGradeBook.jsx';
import StudentPerformanceTracking from './pages/Students/StudentPerformaceTracking.jsx';
import YearlyGradeBook from './pages/Students/YearlyReport.jsx';
import TermlyGradeBooks from './pages/Teachers/GradeBook/TermlyGradeBook/TermlyGradeBooks.jsx';
import TermlyReportList from './pages/Teachers/GradeBook/TermlyGradeBook/TermlyReportList.jsx';
import OurPartnerSchools from './components/Home/OurPartnerSchools.jsx'

import CBCEvidenceUpload from './pages/Teachers/CBCEvidenceUpload.jsx';
import CBCSchemeOfWork from './pages/Teachers/CBCSchemeOfWork.jsx';
import CBCLearnerReport from './pages/Teachers/CBCLearnerReport';
import CompetencyTracker from './pages/Teachers/CompetencyTracker';
import ProgressDashboard from './pages/Teachers/ProgressDashboard.jsx';

import TeacherSidebar from "./pages/Teachers/Sidebar.jsx";
import SuperAdminSidebar from './pages/SuperAdminDashboard/Sidebar.jsx';
import StudentSidebar from './pages/Students/Sidebar.jsx';
import AdminSidebar from './pages/Admin/Sidebar.jsx';

import ContactSupport from './components/ContactSupport.jsx';

import Layout from './Layout';

// Axios interceptor setup
import './axiosSetup.jsx';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/choose-user" element={<ChooseUser />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-signin" element={<AdminSignIn />} />
        <Route path="/parent-signin" element={<ParentSignIn />} />
        <Route path="/teacher-signin" element={<TeacherSignIn />} />
        <Route path="/teacher-signin" element={<TeacherSignIn />} />

        <Route path="/contact-us" element={<ContactSupport/>} />

        <Route path="/admin/*" element={<ProtectedRoute roles={['admin', 'super-admin']}><AdminLayout /></ProtectedRoute>} />
        <Route path="/teacher/*" element={<ProtectedRoute roles={['teacher', 'super-admin']}><TeacherLayout /></ProtectedRoute>} />
        <Route path="/student/*" element={<ProtectedRoute roles={['student', 'parent']}><StudentLayout  /></ProtectedRoute>} />
        <Route path="/super-admin/*" element={<ProtectedRoute roles={['super-admin']}><SuperAdminDashboard /></ProtectedRoute>} />


        <Route path="/admin/classes" element={<Layout><Classes /></Layout>} />
        <Route path="/admin/teachers" element={<Layout><Teachers /></Layout>} />
        <Route path="/admin/students" element={<Layout><Students /></Layout>} />
        <Route path="/admin/communication" element={<Layout><Announcement /></Layout>} />
        <Route path="/admin/curriculum-management" element={<Layout><CurriculumManagement /></Layout>} />
        <Route path="/admin/settings" element={<Layout><SettingsProfile /></Layout>} />
        <Route path="/admin/all-curriculums" element={<Layout><AllCurriculums /></Layout>} />
        <Route path="/admin/teacher-attendance" element={<Layout><AdminViewReportingTime /></Layout>} />
 

        <Route path="/student/assignments" element={<Layout><StudentAssignments /></Layout>} />
        <Route path="/student/settings" element={<Layout><ProfileSection /></Layout>} />
        <Route path="/student/feedback" element={<Layout><Feedback /></Layout>} />
        <Route path="/student/grades" element={<Layout><Grades /></Layout>} />
        <Route path="/student/learning-materials" element={<Layout><LearningMaterials /></Layout>} />
        <Route path="/student/attendance" element={<Layout><Attendance /></Layout>} />
        <Route path="/student/communication" element={<Layout><Communication /></Layout>} />
        <Route path="/student/student-grades" element={<Layout><StudentMarksPage /></Layout>} />
        <Route path='/student/assessments-results' element={<Layout><AssessmentsResults /></Layout>} />
        <Route path='/student/student-gradebook' element={<Layout><StudentGradeBook /></Layout>} />
        <Route path='/student/student-performance-tracking' element={<Layout><StudentPerformanceTracking /></Layout>} />
        <Route path='/student/yearly-gradebook' element={<Layout><YearlyGradeBook /></Layout>} />



        <Route path="/teacher/assignments" element={<Layout><AssignmentSection /></Layout>} />
        <Route path="/teacher/announcement" element={<Layout><CheckAnnouncementSection /></Layout>} />
        <Route path="/teacher/settings" element={<Layout><TeacherProfileSection /></Layout>} />
        <Route path="/teacher/attendance" element={<Layout><CheckAttendanceSection /></Layout>} />
        <Route path="/teacher/lesson-plans" element={<Layout><LessonPlans /></Layout>} />
        <Route path="/teacher/assessments" element={<Layout><Assessments /></Layout>} />
        <Route path="/teacher/performance" element={<Layout><Performance /></Layout>} />
        <Route path="/teacher/enter-marks" element={<Layout><EnterMarksSection /></Layout>} />
        <Route path="/teacher/view-curriculum/:grade/:subject" element={<Layout><ViewCurriculum /></Layout>} />
        <Route path="/teacher/view-curriculum" element={<Layout><ViewCurriculum /></Layout>} />
        <Route path="/teacher/current-view-curriculum" element={<Layout><ViewCurriculumManagement /></Layout>} />
        <Route path="/teacher/student-assignments-submitted" element={<Layout><StudentAssignmentsPage /></Layout>} />
        <Route path="/teacher/manual-assessments" element={<Layout><ManualAssessments /></Layout>} />
        <Route path="/teacher/enter-assessments-marks" element={<Layout><EnterMarksPage /></Layout>} />
        <Route path="/teacher/reporting-time" element={<Layout><ReportingTime /></Layout>} />
        <Route path="/teacher/all-summative-assessments"element={<Layout><AllSummativeAssessments /></Layout>}/>
        <Route path="/teacher/all-formative-assessments"element={<Layout><AllFormativAssessments/></Layout>}/>
        <Route path="/teacher/performance-tracking"element={<Layout><PerformanceTracking/></Layout>}/>
        <Route path="/teacher/gradebook"element={<Layout><GradeBooks /></Layout>}/>
        <Route path="/teacher/resource-center"element={<Layout><ResourceCenter/></Layout>}/>
        <Route path="/teacher/monthly-report-form"element={<Layout><TermlyGradeBooks/></Layout>}/>
        <Route path="/teacher/termly-report-list"element={<Layout><TermlyReportList/></Layout>}/>
        <Route path="/teacher/yearly-report-list"element={<Layout><YearlyReportList/></Layout>}/>

        <Route path="/teacher/evidence-upload"element={<Layout><CBCEvidenceUpload /></Layout>}/>
        <Route path="/teacher/curriculum-planning"element={<Layout><CBCSchemeOfWork/></Layout>}/>
        <Route path="/teacher/learner-reports"element={<Layout><CBCLearnerReport/></Layout>}/>
        <Route path="/teacher/competency-tracking"element={<Layout><CompetencyTracker/></Layout>}/>
        <Route path="/teacher/progress-reports"element={<Layout><ProgressDashboard/></Layout>}/>
        



        <Route path="/super-admin/advanced-analytics" element={<Layout><AdvancedAnalytics /></Layout>} />
        <Route path="/super-admin/integration-options" element={<Layout><IntergrationOptions /></Layout>} />
        <Route path="/super-admin/system-settings" element={<Layout><SystemSettings /></Layout>} />
        <Route path="/super-admin/user-management" element={<Layout><UserManagement /></Layout>} />
        <Route path="/super-admin/all-schools" element={<Layout><AllSchools /></Layout>} />
        <Route path="/super-admin/add-school" element={<Layout><AddSchoolForm /></Layout>} />
        <Route path="/super-admin/all-schools-list" element={<Layout><AllSchoolsList /></Layout>} />
        <Route path="/super-admin/add-teachers" element={<Layout><TeacherForm /></Layout>} />
        <Route path="/super-admin/add-parents" element={<Layout><ParentForm/></Layout>} />
        <Route path="/super-admin/add-assessments/formative" element={<Layout><AddFormativeAssessment/></Layout>} />
        <Route path="/super-admin/add-assessments/summative" element={<Layout><AddSummativeAssessment/></Layout>} />
        <Route path="/super-admin/resources" element={<Layout><Resources/></Layout>} />
        <Route path="/super-admin/resources/assessments" element={<Layout><SuperAssessments/></Layout>} />
        <Route path="/super-admin/resources/notes" element={<Layout><SuperNotes/></Layout>} />
        <Route path="/super-admin/resources/timetable" element={<Layout><SuperTimetable/></Layout>} />
        <Route path="/super-admin/resources/lesson-plans" element={<Layout><SuperLessonPlans/></Layout>} />
        <Route path="/super-admin/add-admin" element={<Layout><AdminForm /></Layout>} />
        <Route path="/super-admin/schools-assessments"element={<Layout><SchoolsAssessments /></Layout>} />

        <Route path="/classes/:schoolId" element={<Layout><SchoolAssessmentClasses /></Layout>} />
        <Route path="/students/:classId"element={<Layout><SchoolAssessmentsStudents /></Layout>} />

      </Routes>
    </Router>
  );
};

export default App;
                                         