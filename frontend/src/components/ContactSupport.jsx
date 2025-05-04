import React, { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaPhone, FaArrowLeft, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const ContactSupport = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [expandedFaqs, setExpandedFaqs] = useState({});

  // Toggle FAQ expansion
  const toggleFaq = (faqId) => {
    setExpandedFaqs(prev => ({
      ...prev,
      [faqId]: !prev[faqId]
    }));
  };

  // Support contact information
  const supportInfo = {
    phone: '+254794455710',
    email: 'brianyondeko03@gmail.com',
    emailSubject: 'ISSUE WITH THE SYSTEM',
  };

  // FAQs organized by user type
  const faqsByType = {
    general: [
      {
        id: 'general-1',
        question: 'How do I reset my password?',
        answer: 'You can reset your password by clicking on the "Forgot Password" link on the login page. Follow the instructions sent to your registered email address to create a new password.'
      },
      {
        id: 'general-2',
        question: 'How can I update my profile information?',
        answer: 'Navigate to your profile settings from any dashboard by clicking on your profile picture or name in the top right corner, then select "Settings" or "Profile". From there, you can update your personal information, contact details, and preferences.'
      },
      {
        id: 'general-3',
        question: 'Is my data secure on this platform?',
        answer: 'Yes, we take data security very seriously. All information is encrypted and stored securely according to industry best practices. We never share your personal information with third parties without your explicit consent.'
      },
      {
        id: 'general-4',
        question: 'The system is running slow. What should I do?',
        answer: 'Try clearing your browser cache and cookies, then restart your browser. If the issue persists, please contact our technical support team via any of the contact methods listed above.'
      }
    ],
    admin: [
      {
        id: 'admin-1',
        question: 'How do I add new students to the system?',
        answer: 'Navigate to "User Management" > "Add Students" in your admin dashboard. You can add students individually or upload a CSV file with multiple student records at once.'
      },
      {
        id: 'admin-2',
        question: 'How do I set up new classes?',
        answer: 'Go to "Academic Setup" > "Add Classes" in your admin dashboard. From there, you can create new classes, assign teachers, and set up the curriculum for each class.'
      },
      {
        id: 'admin-3',
        question: 'How do I manage teacher attendance?',
        answer: 'Access the "User Management" > "Teacher Attendance" section in your admin dashboard. Here you can view, record, and generate reports on teacher attendance.'
      },
      {
        id: 'admin-4',
        question: 'How do I send notifications to all users?',
        answer: 'Use the "Communication" > "Notifications" feature in your admin dashboard to compose and send announcements to all users, specific user groups, or individual users.'
      },
      {
        id: 'admin-5',
        question: 'How do I update the curriculum?',
        answer: 'Navigate to "Academic Setup" > "Curriculum Management" to update, add, or remove curriculum materials for different classes and subjects.'
      }
    ],
    teacher: [
      {
        id: 'teacher-1',
        question: 'How do I create and upload lesson plans?',
        answer: 'Go to "Main" > "Lesson Plans" in your teacher dashboard. You can create new lesson plans using our templates or upload existing ones in PDF or Word format.'
      },
      {
        id: 'teacher-2',
        question: 'How do I record student attendance?',
        answer: 'Navigate to "Student Management" > "Student Attendance" in your dashboard. Select the class and date, then mark each student as present, absent, or late.'
      },
      {
        id: 'teacher-3',
        question: 'How do I enter assessment marks?',
        answer: 'Access "Student Management" > "Enter Assessments Marks" from your dashboard. Select the class, subject, and assessment, then enter marks for each student.'
      },
      {
        id: 'teacher-4',
        question: 'How do I communicate with parents?',
        answer: 'Use the "Resources & Communication" > "Parent Communication" feature to send messages to individual parents or groups of parents about student progress or class announcements.'
      },
      {
        id: 'teacher-5',
        question: 'How do I assign homework?',
        answer: 'Go to "Student Management" > "Assignments" in your dashboard. Create a new assignment, set the due date, attach any necessary files, and select the class to assign it to.'
      },
      {
        id: 'teacher-6',
        question: 'How do I track student performance?',
        answer: 'Use the "Student Management" > "Performance Tracking" tool to view comprehensive reports on student achievement, identify trends, and create intervention strategies.'
      }
    ],
    student: [
      {
        id: 'student-1',
        question: 'How do I view my assignments?',
        answer: 'Navigate to "Academic" > "Assignments" in your student dashboard to see all current and past assignments, due dates, and submission status.'
      },
      {
        id: 'student-2',
        question: 'How do I check my grades?',
        answer: 'You can view your grades by going to "Performance" > "Grades" in your dashboard. This shows your scores for individual assignments, tests, and overall course grades.'
      },
      {
        id: 'student-3',
        question: 'Where can I find learning materials?',
        answer: 'Access "Academic" > "Learning Materials" to find textbooks, handouts, video lectures, and other resources shared by your teachers.'
      },
      {
        id: 'student-4',
        question: 'How do I check my attendance record?',
        answer: 'Go to "Academic" > "Attendance" in your student dashboard to view your attendance history, including absences and tardiness records.'
      },
      {
        id: 'student-5',
        question: 'How do I see my performance trends?',
        answer: 'Visit "Performance" > "Performance Tracking" to see graphs and statistics about your academic progress over time across different subjects.'
      },
      {
        id: 'student-6',
        question: 'How do I receive announcements?',
        answer: 'School-wide and class-specific announcements appear in "Communication" > "Announcements" in your dashboard. You may also receive email notifications depending on your settings.'
      }
    ]
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <button 
          onClick={() => window.history.back()} 
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <FaArrowLeft className="mr-2" /> Back
        </button>
      </div>
      
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Contact Support</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Need help? Our support team is ready to assist you. Choose your preferred method of contact.
        </p>
      </div>
      
      {/* Contact options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-center w-16 h-16 mx-auto bg-green-100 text-green-500 rounded-full mb-4">
            <FaWhatsapp className="text-3xl" />
          </div>
          <h3 className="text-lg font-semibold text-center mb-2">WhatsApp</h3>
          <p className="text-gray-600 text-center text-sm mb-4">Quick responses for urgent issues</p>
          <div className="text-center">
            <a 
              href={`https://wa.me/${supportInfo.phone.replace(/[+\s]/g, '')}`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              Message Us
            </a>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-center w-16 h-16 mx-auto bg-blue-100 text-blue-500 rounded-full mb-4">
            <FaEnvelope className="text-3xl" />
          </div>
          <h3 className="text-lg font-semibold text-center mb-2">Email</h3>
          <p className="text-gray-600 text-center text-sm mb-4">Send detailed questions or reports</p>
          <div className="text-center">
            <a 
              href={`mailto:${supportInfo.email}?subject=${encodeURIComponent(supportInfo.emailSubject)}`}
              className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-100 text-red-500 rounded-full mb-4">
            <FaPhone className="text-3xl" />
          </div>
          <h3 className="text-lg font-semibold text-center mb-2">Phone</h3>
          <p className="text-gray-600 text-center text-sm mb-4">Call us directly for immediate help</p>
          <div className="text-center">
            <a 
              href={`tel:${supportInfo.phone}`}
              className="inline-block px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
            >
              Call Support
            </a>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6 mt-12">
        <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        
        {/* FAQ Tabs */}
        <div className="flex flex-wrap justify-center mb-8 border-b border-gray-200">
          <button 
            className={`px-4 py-2 font-medium text-sm mx-1 mb-2 rounded-t-lg transition-colors ${
              activeTab === 'general' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => setActiveTab('general')}
          >
            General
          </button>
          <button 
            className={`px-4 py-2 font-medium text-sm mx-1 mb-2 rounded-t-lg transition-colors ${
              activeTab === 'admin' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => setActiveTab('admin')}
          >
            Administrator
          </button>
          <button 
            className={`px-4 py-2 font-medium text-sm mx-1 mb-2 rounded-t-lg transition-colors ${
              activeTab === 'teacher' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => setActiveTab('teacher')}
          >
            Teacher
          </button>
          <button 
            className={`px-4 py-2 font-medium text-sm mx-1 mb-2 rounded-t-lg transition-colors ${
              activeTab === 'student' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => setActiveTab('student')}
          >
            Student
          </button>
        </div>
        
        {/* FAQ Accordion */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqsByType[activeTab].map((faq) => (
            <div 
              key={faq.id} 
              className="border border-gray-200 rounded-lg overflow-hidden transition-shadow hover:shadow-md"
            >
              <button
                className="w-full text-left p-4 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={() => toggleFaq(faq.id)}
              >
                <span className="font-medium text-gray-800">{faq.question}</span>
                {expandedFaqs[faq.id] ? (
                  <FaChevronUp className="text-gray-500 flex-shrink-0" />
                ) : (
                  <FaChevronDown className="text-gray-500 flex-shrink-0" />
                )}
              </button>
              
              {expandedFaqs[faq.id] && (
                <div className="p-4 bg-white border-t border-gray-200">
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Still need help message */}
        <div className="mt-8 text-center bg-blue-50 p-4 rounded-lg max-w-2xl mx-auto">
          <p className="text-gray-700 mb-2">
            Can't find what you're looking for? Reach out to our support team using any of the contact methods above.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactSupport;