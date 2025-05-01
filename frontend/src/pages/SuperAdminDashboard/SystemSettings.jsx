import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Save, Server, Shield, Bell, UserCog, Database, Globe, Clock, Lock, FileText, MessageSquare, Settings, ToggleLeft, HardDrive, RefreshCw } from 'lucide-react';

const SystemSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Sample state for form values - in a real app, these would connect to your backend
  const [settings, setSettings] = useState({
    siteName: 'Enterprise Portal',
    siteUrl: 'https://example.com',
    adminEmail: 'admin@example.com',
    maintenanceMode: false,
    debugMode: false,
    sessionTimeout: 30,
    maxUploadSize: 50,
    allowUserRegistration: true,
    emailNotifications: true,
    twoFactorAuth: false,
    apiEnabled: true,
    logRetentionDays: 90,
    backupFrequency: 'daily',
    theme: 'light',
    language: 'en',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would submit the changes to your backend
    toast.success('Settings saved successfully!', {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      className: "responsive-toast"
    });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">General Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium">Site Name</label>
                <input
                  type="text"
                  name="siteName"
                  value={settings.siteName}
                  onChange={handleChange}
                  className="w-full p-2 border rounded shadow-sm"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium">Site URL</label>
                <input
                  type="url"
                  name="siteUrl"
                  value={settings.siteUrl}
                  onChange={handleChange}
                  className="w-full p-2 border rounded shadow-sm"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium">Admin Email</label>
                <input
                  type="email"
                  name="adminEmail"
                  value={settings.adminEmail}
                  onChange={handleChange}
                  className="w-full p-2 border rounded shadow-sm"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium">Default Language</label>
                <select
                  name="language"
                  value={settings.language}
                  onChange={handleChange}
                  className="w-full p-2 border rounded shadow-sm"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="maintenanceMode"
                  name="maintenanceMode"
                  checked={settings.maintenanceMode}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor="maintenanceMode" className="text-sm">Maintenance Mode</label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="debugMode"
                  name="debugMode"
                  checked={settings.debugMode}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor="debugMode" className="text-sm">Debug Mode</label>
              </div>
            </div>
          </div>
        );
        
      case 'security':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Security Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium">Session Timeout (minutes)</label>
                <input
                  type="number"
                  name="sessionTimeout"
                  value={settings.sessionTimeout}
                  onChange={handleChange}
                  className="w-full p-2 border rounded shadow-sm"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium">Password Policy</label>
                <select className="w-full p-2 border rounded shadow-sm">
                  <option>Standard (8+ chars, 1 number)</option>
                  <option>Strong (10+ chars, mixed case, numbers, symbols)</option>
                  <option>Custom Policy</option>
                </select>
              </div>
            </div>
            
            <div className="flex flex-col space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="twoFactorAuth"
                  name="twoFactorAuth"
                  checked={settings.twoFactorAuth}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor="twoFactorAuth" className="text-sm">Enforce Two-Factor Authentication for Admins</label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="allowUserRegistration"
                  name="allowUserRegistration"
                  checked={settings.allowUserRegistration}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor="allowUserRegistration" className="text-sm">Allow User Self-Registration</label>
              </div>
              
              <div className="bg-blue-50 p-4 rounded border border-blue-200">
                <h3 className="font-medium text-blue-800">Security Log</h3>
                <p className="text-sm text-blue-600">Last security scan completed on April 13, 2025. No vulnerabilities detected.</p>
              </div>
            </div>
          </div>
        );
        
      case 'api':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">API Configuration</h2>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="apiEnabled"
                  name="apiEnabled"
                  checked={settings.apiEnabled}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor="apiEnabled" className="text-sm">Enable API Access</label>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium">API Rate Limit (requests/minute)</label>
                  <input
                    type="number"
                    className="w-full p-2 border rounded shadow-sm"
                    defaultValue="60"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium">API Version</label>
                  <select className="w-full p-2 border rounded shadow-sm">
                    <option>v1 (Stable)</option>
                    <option>v2 (Beta)</option>
                  </select>
                </div>
              </div>
              
              <div className="border p-4 rounded bg-gray-50">
                <h3 className="font-medium mb-2">API Keys</h3>
                <div className="flex justify-between items-center mb-2 p-2 bg-white border rounded">
                  <div>
                    <div className="font-medium">Production Key</div>
                    <div className="text-sm text-gray-500">Last used: 2 hours ago</div>
                  </div>
                  <button 
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                    onClick={() => toast.info('API key regenerated', { 
                      position: "top-center",
                      autoClose: 2000,
                      className: "responsive-toast"
                    })}
                  >
                    Regenerate
                  </button>
                </div>
                <div className="flex justify-between items-center p-2 bg-white border rounded">
                  <div>
                    <div className="font-medium">Development Key</div>
                    <div className="text-sm text-gray-500">Last used: 5 days ago</div>
                  </div>
                  <button 
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                    onClick={() => toast.info('API key regenerated', { 
                      position: "top-center",
                      autoClose: 2000,
                      className: "responsive-toast"
                    })}
                  >
                    Regenerate
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'storage':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Storage Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium">Max Upload Size (MB)</label>
                <input
                  type="number"
                  name="maxUploadSize"
                  value={settings.maxUploadSize}
                  onChange={handleChange}
                  className="w-full p-2 border rounded shadow-sm"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium">Storage Provider</label>
                <select className="w-full p-2 border rounded shadow-sm">
                  <option>Local Server</option>
                  <option>Amazon S3</option>
                  <option>Google Cloud Storage</option>
                  <option>Azure Blob Storage</option>
                </select>
              </div>
            </div>
            
            <div className="border p-4 rounded">
              <h3 className="font-medium mb-2">Storage Usage</h3>
              <div className="h-4 bg-gray-200 rounded-full mb-2">
                <div className="h-4 bg-blue-600 rounded-full w-2/3"></div>
              </div>
              <div className="flex justify-between text-sm">
                <span>Used: 64.7 GB</span>
                <span>Total: 100 GB</span>
              </div>
              <button 
                className="mt-2 text-blue-600 text-sm hover:underline"
                onClick={() => toast.info('Storage upgrade options displayed', { 
                  position: "top-center",
                  autoClose: 2000,
                  className: "responsive-toast"
                })}
              >
                Purchase Additional Storage
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border p-4 rounded">
                <h3 className="font-medium mb-2">Backup Configuration</h3>
                <div className="space-y-2">
                  <label className="block text-sm">Backup Frequency</label>
                  <select
                    name="backupFrequency"
                    value={settings.backupFrequency}
                    onChange={handleChange}
                    className="w-full p-2 border rounded shadow-sm"
                  >
                    <option value="hourly">Hourly</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>
              
              <div className="border p-4 rounded">
                <h3 className="font-medium mb-2">Cleanup Settings</h3>
                <div className="space-y-2">
                  <label className="block text-sm">Log Retention (days)</label>
                  <input
                    type="number"
                    name="logRetentionDays"
                    value={settings.logRetentionDays}
                    onChange={handleChange}
                    className="w-full p-2 border rounded shadow-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'notifications':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Notification Settings</h2>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="emailNotifications"
                  name="emailNotifications"
                  checked={settings.emailNotifications}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor="emailNotifications" className="text-sm">Enable Email Notifications</label>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium">SMTP Server</label>
                  <input
                    type="text"
                    className="w-full p-2 border rounded shadow-sm"
                    defaultValue="smtp.example.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium">SMTP Port</label>
                  <input
                    type="number"
                    className="w-full p-2 border rounded shadow-sm"
                    defaultValue="587"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Sender Email</label>
                  <input
                    type="email"
                    className="w-full p-2 border rounded shadow-sm"
                    defaultValue="noreply@example.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Encryption Method</label>
                  <select className="w-full p-2 border rounded shadow-sm">
                    <option>TLS</option>
                    <option>SSL</option>
                    <option>None</option>
                  </select>
                </div>
              </div>
              
              <div className="border p-4 rounded">
                <h3 className="font-medium mb-2">Notification Templates</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-gray-50 hover:bg-gray-100">
                    <span>User Registration</span>
                    <button className="text-blue-600 hover:underline">Edit</button>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 hover:bg-gray-100">
                    <span>Password Reset</span>
                    <button className="text-blue-600 hover:underline">Edit</button>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 hover:bg-gray-100">
                    <span>System Alerts</span>
                    <button className="text-blue-600 hover:underline">Edit</button>
                  </div>
                </div>
              </div>
              
              <div className="border p-4 rounded">
                <h3 className="font-medium mb-2">Test Configuration</h3>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="Enter email address" 
                    className="flex-grow p-2 border rounded-l"
                  />
                  <button 
                    className="bg-blue-600 text-white px-4 py-2 rounded-r hover:bg-blue-700"
                    onClick={() => toast.success('Test email sent', { 
                      position: "top-center",
                      autoClose: 2000,
                      className: "responsive-toast"
                    })}
                  >
                    Send Test
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'logs':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">System Logs</h2>
            
            <div className="mb-4 flex flex-col sm:flex-row justify-between items-center gap-2">
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <select className="p-2 border rounded">
                  <option>All Logs</option>
                  <option>Error Logs</option>
                  <option>Access Logs</option>
                  <option>Security Logs</option>
                </select>
                <select className="p-2 border rounded">
                  <option>Last 24 Hours</option>
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Custom Range</option>
                </select>
              </div>
              <div>
                <button className="flex items-center bg-gray-100 px-3 py-1 rounded border hover:bg-gray-200 w-full justify-center sm:w-auto">
                  <RefreshCw size={16} className="mr-1" />
                  <span>Refresh</span>
                </button>
              </div>
            </div>
            
            <div className="border rounded overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Timestamp
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Level
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Source
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Message
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">2025-04-14 10:23:45</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                        ERROR
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">Authentication</td>
                    <td className="px-6 py-4 text-sm">Failed login attempt for user admin@example.com</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">2025-04-14 10:15:32</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        INFO
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">System</td>
                    <td className="px-6 py-4 text-sm">Backup completed successfully</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">2025-04-14 09:45:12</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        WARN
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">Database</td>
                    <td className="px-6 py-4 text-sm">High database load detected</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">2025-04-14 09:30:05</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        INFO
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">User</td>
                    <td className="px-6 py-4 text-sm">New user registered: john.doe@example.com</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <div className="text-sm text-gray-500 mb-2 sm:mb-0">Showing 4 of 1,243 log entries</div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 border rounded bg-white">Previous</button>
                <button className="px-3 py-1 border rounded bg-blue-600 text-white">Next</button>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-end gap-2">
              <button className="flex items-center px-3 py-2 border rounded hover:bg-gray-50 justify-center">
                <FileText size={16} className="mr-1" />
                Export Logs
              </button>
              <button className="flex items-center px-3 py-2 border rounded text-red-600 hover:bg-red-50 justify-center">
                Clear Logs
              </button>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      {/* Custom Toast Container with responsive styling */}
      <ToastContainer 
        position="top-center"
        autoClose={2000}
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
      
      {/* Add custom styles for responsive toast in head */}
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
      
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold flex items-center">
              <Settings className="mr-2" size={24} />
              System Settings
            </h1>
            <p className="text-gray-500">Configure global system parameters and preferences</p>
          </div>
          
          <div className="flex flex-col md:flex-row">
            {/* Sidebar */}
            <div className="w-full md:w-64 bg-gray-50 p-4 border-r">
              <nav className="space-y-1">
                <button
                  className={`flex items-center w-full px-4 py-2 text-left rounded-md ${activeTab === 'general' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('general')}
                >
                  <Globe size={18} className="mr-2" />
                  General
                </button>
                
                <button
                  className={`flex items-center w-full px-4 py-2 text-left rounded-md ${activeTab === 'security' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('security')}
                >
                  <Shield size={18} className="mr-2" />
                  Security
                </button>
                
                <button
                  className={`flex items-center w-full px-4 py-2 text-left rounded-md ${activeTab === 'api' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('api')}
                >
                  <Server size={18} className="mr-2" />
                  API Configuration
                </button>
                
                <button
                  className={`flex items-center w-full px-4 py-2 text-left rounded-md ${activeTab === 'storage' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('storage')}
                >
                  <Database size={18} className="mr-2" />
                  Storage & Backup
                </button>
                
                <button
                  className={`flex items-center w-full px-4 py-2 text-left rounded-md ${activeTab === 'notifications' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('notifications')}
                >
                  <Bell size={18} className="mr-2" />
                  Notifications
                </button>
                
                <button
                  className={`flex items-center w-full px-4 py-2 text-left rounded-md ${activeTab === 'logs' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                  onClick={() => setActiveTab('logs')}
                >
                  <FileText size={18} className="mr-2" />
                  System Logs
                </button>
              </nav>
              
              <div className="mt-8 p-4 bg-blue-50 rounded border border-blue-200">
                <h3 className="font-medium text-blue-800 flex items-center">
                  <HardDrive size={16} className="mr-1" />
                  System Status
                </h3>
                <div className="mt-2 text-sm">
                  <div className="flex justify-between">
                    <span>CPU:</span>
                    <span className="font-medium">24%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Memory:</span>
                    <span className="font-medium">3.2/8 GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Uptime:</span>
                    <span className="font-medium">15 days</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main content */}
            <div className="flex-1 p-4 sm:p-6">
              <form onSubmit={handleSubmit}>
                {renderTabContent()}
                
                <div className="mt-8 border-t pt-4 flex flex-col sm:flex-row gap-2 justify-end">
                  <button 
                    type="button" 
                    className="px-4 py-2 border rounded hover:bg-gray-50 w-full sm:w-auto"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center justify-center w-full sm:w-auto"
                  >
                    <Save size={18} className="mr-1" />
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;
