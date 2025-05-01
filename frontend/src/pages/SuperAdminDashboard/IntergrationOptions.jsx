import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  FaLink, 
  FaGoogle, 
  FaMicrosoft, 
  FaVideo, 
  FaSlack, 
  FaApple, 
  FaDropbox,
  FaChevronRight
} from 'react-icons/fa';

const IntegrationOptions = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [integrating, setIntegrating] = useState(false);
  const [activeIntegration, setActiveIntegration] = useState(null);

  const integrationOptions = [
    { 
      id: 'google-classroom', 
      name: 'Google Classroom', 
      description: 'Connect with Google Classroom to sync courses, assignments, and students automatically',
      icon: <FaGoogle className="text-red-500" />,
      color: 'bg-red-50 border-red-200 hover:bg-red-100'
    },
    { 
      id: 'microsoft-teams', 
      name: 'Microsoft Teams', 
      description: 'Integrate with Microsoft Teams for seamless communication and class management',
      icon: <FaMicrosoft className="text-blue-600" />,
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100'
    },
    { 
      id: 'zoom', 
      name: 'Zoom', 
      description: 'Connect your Zoom account to schedule and manage virtual class sessions',
      icon: <FaVideo className="text-blue-400" />,
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100'
    },
    { 
      id: 'slack', 
      name: 'Slack', 
      description: 'Connect with Slack for team collaboration and announcements',
      icon: <FaSlack className="text-purple-500" />,
      color: 'bg-purple-50 border-purple-200 hover:bg-purple-100'
    },
    { 
      id: 'apple-school', 
      name: 'Apple School Manager', 
      description: 'Integrate with Apple School Manager for device and app management',
      icon: <FaApple className="text-gray-700" />,
      color: 'bg-gray-50 border-gray-200 hover:bg-gray-100'
    },
    { 
      id: 'dropbox', 
      name: 'Dropbox', 
      description: 'Connect Dropbox to easily share and store class materials and assignments',
      icon: <FaDropbox className="text-blue-500" />,
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100'
    }
  ];

  const handleIntegrationOptionClick = (option) => {
    setActiveIntegration(option);
    setIntegrating(true);
    
    // Simulate integration process
    setTimeout(() => {
      setIntegrating(false);
      toast.success(`Successfully connected with ${option.name}!`, {
        position: "top-center",
        autoClose: 3000,
        className: "responsive-toast"
      });
    }, 2000);
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Custom Toast Container */}
        <ToastContainer 
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          toastClassName="responsive-toast"
          style={{
            width: 'auto',
            maxWidth: '90%'
          }}
        />
        
        {/* Add custom styles for responsive toast */}
        <style jsx global>{`
          .responsive-toast {
            font-size: 0.9rem;
            max-width: 90vw;
            width: auto;
          }
          
          @media (min-width: 768px) {
            .responsive-toast {
              font-size: 1rem;
              max-width: 500px;
            }
          }
        `}</style>
        
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Integration Center</h1>
          <p className="text-gray-600 mt-1">Connect your school system with external services</p>
        </div>
        
        {/* Integration Options Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaLink className="mr-2 text-blue-600" />
            Available Integrations
          </h2>
          
          <p className="text-gray-600 mb-6">
            Enhance your school management by connecting with these popular educational platforms. 
            Each integration provides unique features to improve teaching and administration.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrationOptions.map((option) => (
              <div 
                key={option.id}
                className={`border rounded-lg overflow-hidden transition-all ${option.color}`}
              >
                <div className="p-4">
                  <div className="flex items-center mb-3">
                    <div className="p-2 bg-white rounded-full shadow-sm mr-3">
                      {option.icon}
                    </div>
                    <h3 className="font-medium">{option.name}</h3>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4 min-h-[60px]">
                    {option.description}
                  </p>
                  
                  <button
                    onClick={() => handleIntegrationOptionClick(option)}
                    disabled={integrating && activeIntegration?.id === option.id}
                    className={`w-full py-2 px-4 rounded-lg flex items-center justify-center transition-all
                      ${integrating && activeIntegration?.id === option.id 
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                  >
                    {integrating && activeIntegration?.id === option.id ? (
                      <>
                        <div className="w-5 h-5 border-t-2 border-b-2 border-white rounded-full animate-spin mr-2"></div>
                        Connecting...
                      </>
                    ) : (
                      <>
                        Connect
                        <FaChevronRight className="ml-2 text-sm" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Integration Benefits */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
            Benefits of Integration
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <h3 className="font-medium text-green-700 mb-2">Time Saving</h3>
              <p className="text-sm text-gray-700">
                Automate repetitive tasks like attendance tracking, grade synchronization, 
                and assignment distribution across platforms.
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-medium text-blue-700 mb-2">Enhanced Communication</h3>
              <p className="text-sm text-gray-700">
                Create a unified communication system between teachers, students, 
                and parents across multiple platforms.
              </p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
              <h3 className="font-medium text-purple-700 mb-2">Data Consistency</h3>
              <p className="text-sm text-gray-700">
                Maintain consistent student records, grades, and class information
                across all your educational tools.
              </p>
            </div>
            
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
              <h3 className="font-medium text-amber-700 mb-2">Better Analytics</h3>
              <p className="text-sm text-gray-700">
                Get comprehensive insights by combining data from multiple sources
                into unified reports and dashboards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationOptions;
