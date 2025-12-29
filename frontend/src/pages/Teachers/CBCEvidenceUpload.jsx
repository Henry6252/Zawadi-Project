import React, { useState, useRef } from 'react';
import { Upload, Camera, Mic, Video, FileText, X, Eye, Check, Clock, Send, ChevronDown, User, BookOpen } from 'lucide-react';

const CBCEvidenceUpload = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedLearner, setSelectedLearner] = useState(null);
  const [selectedCompetency, setSelectedCompetency] = useState('');
  const [selectedOutcome, setSelectedOutcome] = useState('');
  const [evidenceType, setEvidenceType] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [evidenceList, setEvidenceList] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  
  const fileInputRef = useRef(null);
  const videoInputRef = useRef(null);

  // Mock data
  const classes = ['Grade 1A', 'Grade 2B', 'Grade 3C', 'Grade 4A'];
  const subjects = ['Mathematics', 'English', 'Kiswahili', 'Science', 'Social Studies'];
  const learners = [
    { id: 1, name: 'Amina Wanjiru', admNo: '2024001', avatar: 'AW' },
    { id: 2, name: 'Brian Ochieng', admNo: '2024002', avatar: 'BO' },
    { id: 3, name: 'Chelangat Faith', admNo: '2024003', avatar: 'CF' }
  ];
  
  const competencies = [
    'Communication and Collaboration',
    'Critical Thinking and Problem Solving',
    'Creativity and Imagination',
    'Digital Literacy',
    'Learning to Learn',
    'Self-Efficacy'
  ];
  
  const learningOutcomes = [
    'Demonstrates understanding of number concepts',
    'Applies problem-solving strategies effectively',
    'Communicates mathematical ideas clearly',
    'Works collaboratively in group activities'
  ];

  const mockEvidenceHistory = [
    {
      id: 1,
      date: '2024-12-15',
      type: 'photo',
      competency: 'Critical Thinking',
      outcome: 'Demonstrates understanding of number concepts',
      status: 'approved',
      remarks: 'Excellent problem-solving approach'
    },
    {
      id: 2,
      date: '2024-12-10',
      type: 'video',
      competency: 'Communication',
      outcome: 'Communicates ideas clearly',
      status: 'submitted',
      remarks: 'Good presentation skills shown'
    }
  ];

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile({
        file,
        type,
        preview: URL.createObjectURL(file),
        name: file.name,
        size: (file.size / 1024).toFixed(2) + ' KB'
      });
      setEvidenceType(type);
      setShowPreview(true);
    }
  };

  const handleSubmit = (status) => {
    const newEvidence = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      type: evidenceType,
      competency: selectedCompetency,
      outcome: selectedOutcome,
      status: status,
      remarks: remarks,
      term: 'Term 1, 2025',
      file: uploadedFile
    };
    
    setEvidenceList([newEvidence, ...evidenceList]);
    resetForm();
    alert(`Evidence ${status === 'draft' ? 'saved as draft' : 'submitted'} successfully!`);
  };

  const resetForm = () => {
    setUploadedFile(null);
    setRemarks('');
    setShowPreview(false);
    setEvidenceType('');
    setCurrentStep(1);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return 'bg-green-100 text-green-700';
      case 'submitted': return 'bg-blue-100 text-blue-700';
      case 'draft': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'photo': return <Camera className="w-4 h-4" />;
      case 'audio': return <Mic className="w-4 h-4" />;
      case 'video': return <Video className="w-4 h-4" />;
      case 'document': return <FileText className="w-4 h-4" />;
      default: return <Upload className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 lg:ml-64">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 sm:p-6 shadow-lg mt-16 lg:mt-0">
        <h1 className="text-xl sm:text-2xl font-bold mb-1">CBC Evidence Upload</h1>
        <p className="text-purple-100 text-xs sm:text-sm">Competency-Based Assessment</p>
      </div>

      <div className="max-w-4xl mx-auto p-3 sm:p-4 space-y-3 sm:space-y-4 pb-6">
        {/* Progress Steps */}
        <div className="bg-white rounded-lg shadow p-3 sm:p-4">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-semibold text-xs sm:text-base ${
                  currentStep >= step ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`flex-1 h-1 mx-1 sm:mx-2 ${
                    currentStep > step ? 'bg-purple-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] sm:text-xs text-gray-600">
            <span className="text-center">Select Learner</span>
            <span className="text-center">Competency</span>
            <span className="text-center">Upload</span>
            <span className="text-center">Review</span>
          </div>
        </div>

        {/* Step 1: Selection */}
        {currentStep === 1 && (
          <div className="space-y-3 sm:space-y-4">
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-purple-600" />
                Class & Subject
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Select Class</label>
                  <div className="relative">
                    <select
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
                    >
                      <option value="">Choose class...</option>
                      {classes.map(cls => (
                        <option key={cls} value={cls}>{cls}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 sm:right-3 top-2 sm:top-3.5 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Select Subject</label>
                  <div className="relative">
                    <select
                      value={selectedSubject}
                      onChange={(e) => setSelectedSubject(e.target.value)}
                      className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
                    >
                      <option value="">Choose subject...</option>
                      {subjects.map(subj => (
                        <option key={subj} value={subj}>{subj}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 sm:right-3 top-2 sm:top-3.5 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center">
                <User className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-purple-600" />
                Select Learner
              </h2>
              
              <div className="grid grid-cols-1 gap-2 sm:gap-3">
                {learners.map(learner => (
                  <div
                    key={learner.id}
                    onClick={() => setSelectedLearner(learner)}
                    className={`p-3 sm:p-4 border-2 rounded-lg cursor-pointer transition ${
                      selectedLearner?.id === learner.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white font-semibold mr-3 text-sm">
                        {learner.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-sm sm:text-base">{learner.name}</p>
                        <p className="text-xs sm:text-sm text-gray-600">Adm No: {learner.admNo}</p>
                      </div>
                      {selectedLearner?.id === learner.id && (
                        <Check className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setCurrentStep(2)}
              disabled={!selectedClass || !selectedSubject || !selectedLearner}
              className="w-full py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition text-sm sm:text-base"
            >
              Continue to Competency Selection
            </button>
          </div>
        )}

        {/* Step 2: Competency Selection */}
        {currentStep === 2 && (
          <div className="space-y-3 sm:space-y-4">
            {selectedLearner && (
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-3 sm:p-4 border border-purple-200">
                <div className="flex items-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white font-semibold mr-3 text-sm">
                    {selectedLearner.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm sm:text-base">{selectedLearner.name}</p>
                    <p className="text-xs sm:text-sm text-gray-600">{selectedClass} • {selectedSubject}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Select Competency</h2>
              <div className="space-y-2">
                {competencies.map(comp => (
                  <div
                    key={comp}
                    onClick={() => setSelectedCompetency(comp)}
                    className={`p-2.5 sm:p-3 border-2 rounded-lg cursor-pointer transition ${
                      selectedCompetency === comp
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <p className="font-medium text-gray-900 text-sm sm:text-base">{comp}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Select Learning Outcome</h2>
              <div className="space-y-2">
                {learningOutcomes.map(outcome => (
                  <div
                    key={outcome}
                    onClick={() => setSelectedOutcome(outcome)}
                    className={`p-2.5 sm:p-3 border-2 rounded-lg cursor-pointer transition ${
                      selectedOutcome === outcome
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <p className="text-xs sm:text-sm text-gray-900">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex-1 py-2.5 sm:py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition text-sm sm:text-base"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                disabled={!selectedCompetency || !selectedOutcome}
                className="flex-1 py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition text-sm sm:text-base"
              >
                Continue to Upload
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Evidence Upload */}
        {currentStep === 3 && (
          <div className="space-y-3 sm:space-y-4">
            {selectedLearner && (
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-3 sm:p-4 border border-purple-200">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white font-semibold mr-3 text-sm">
                    {selectedLearner.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{selectedLearner.name}</p>
                    <p className="text-xs text-gray-600">{selectedClass} • {selectedSubject}</p>
                  </div>
                </div>
                <div className="text-xs text-gray-700 bg-white rounded p-2 mt-2">
                  <p className="font-semibold">{selectedCompetency}</p>
                  <p className="text-gray-600 mt-1">{selectedOutcome}</p>
                </div>
              </div>
            )}

            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Upload Evidence</h2>
              
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-6">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 sm:p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition flex flex-col items-center"
                >
                  <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm font-medium">Photo</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'photo')}
                  className="hidden"
                />

                <button
                  onClick={() => {
                    setIsRecording(!isRecording);
                    setEvidenceType('audio');
                  }}
                  className={`p-3 sm:p-4 border-2 border-dashed rounded-lg transition flex flex-col items-center ${
                    isRecording
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-300 hover:border-purple-500 hover:bg-purple-50'
                  }`}
                >
                  <Mic className={`w-6 h-6 sm:w-8 sm:h-8 mb-1 sm:mb-2 ${isRecording ? 'text-red-600' : 'text-purple-600'}`} />
                  <span className="text-xs sm:text-sm font-medium">{isRecording ? 'Recording...' : 'Audio'}</span>
                </button>

                <button
                  onClick={() => videoInputRef.current?.click()}
                  className="p-3 sm:p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition flex flex-col items-center"
                >
                  <Video className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm font-medium">Video</span>
                </button>
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  onChange={(e) => handleFileUpload(e, 'video')}
                  className="hidden"
                />

                <button
                  onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = '.pdf,.doc,.docx';
                    input.onchange = (e) => handleFileUpload(e, 'document');
                    input.click();
                  }}
                  className="p-3 sm:p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition flex flex-col items-center"
                >
                  <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm font-medium">Document</span>
                </button>
              </div>

              {uploadedFile && (
                <div className="border border-purple-200 rounded-lg p-3 sm:p-4 bg-purple-50 mb-3 sm:mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {getTypeIcon(uploadedFile.type)}
                      <div className="ml-3">
                        <p className="font-medium text-xs sm:text-sm">{uploadedFile.name}</p>
                        <p className="text-[10px] sm:text-xs text-gray-600">{uploadedFile.size}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setUploadedFile(null)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Teacher Remarks</label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Add your observations about the learner's performance..."
                  rows="4"
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-xs sm:text-sm"
                />
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex-1 py-2.5 sm:py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition text-sm sm:text-base"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                disabled={!uploadedFile || !remarks}
                className="flex-1 py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition text-sm sm:text-base"
              >
                Review & Submit
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Review & Submit */}
        {currentStep === 4 && (
          <div className="space-y-3 sm:space-y-4">
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center">
                <Eye className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-purple-600" />
                Review Evidence
              </h2>

              <div className="space-y-3 sm:space-y-4">
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <h3 className="font-semibold text-xs sm:text-sm text-gray-700 mb-2">Learner Information</h3>
                  <p className="text-gray-900 text-sm sm:text-base">{selectedLearner.name}</p>
                  <p className="text-xs sm:text-sm text-gray-600">{selectedClass} • {selectedSubject}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <h3 className="font-semibold text-xs sm:text-sm text-gray-700 mb-2">Assessment Details</h3>
                  <p className="text-xs sm:text-sm"><span className="font-medium">Competency:</span> {selectedCompetency}</p>
                  <p className="text-xs sm:text-sm mt-1"><span className="font-medium">Learning Outcome:</span> {selectedOutcome}</p>
                  <p className="text-xs sm:text-sm mt-1"><span className="font-medium">Term:</span> Term 1, 2025</p>
                  <p className="text-xs sm:text-sm mt-1"><span className="font-medium">Date:</span> {new Date().toLocaleDateString()}</p>
                </div>

                {uploadedFile && (
                  <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                    <h3 className="font-semibold text-xs sm:text-sm text-gray-700 mb-2">Uploaded Evidence</h3>
                    <div className="flex items-center">
                      {getTypeIcon(uploadedFile.type)}
                      <div className="ml-3">
                        <p className="font-medium text-xs sm:text-sm">{uploadedFile.name}</p>
                        <p className="text-[10px] sm:text-xs text-gray-600">{uploadedFile.type} • {uploadedFile.size}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <h3 className="font-semibold text-xs sm:text-sm text-gray-700 mb-2">Teacher Remarks</h3>
                  <p className="text-xs sm:text-sm text-gray-900">{remarks}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={() => handleSubmit('draft')}
                className="flex-1 py-2.5 sm:py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center justify-center text-sm sm:text-base"
              >
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Save as Draft
              </button>
              <button
                onClick={() => handleSubmit('submitted')}
                className="flex-1 py-2.5 sm:py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center justify-center text-sm sm:text-base"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Submit
              </button>
            </div>
          </div>
        )}

        {/* Evidence Timeline */}
        {evidenceList.length > 0 && (
          <div className="bg-white rounded-lg shadow p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Evidence Timeline</h2>
            <div className="space-y-2 sm:space-y-3">
              {evidenceList.map(evidence => (
                <div key={evidence.id} className="border border-gray-200 rounded-lg p-3 sm:p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-purple-100 flex items-center justify-center mr-2 sm:mr-3">
                        {getTypeIcon(evidence.type)}
                      </div>
                      <div>
                        <p className="font-semibold text-xs sm:text-sm">{evidence.competency}</p>
                        <p className="text-[10px] sm:text-xs text-gray-600">{evidence.date} • {evidence.term}</p>
                      </div>
                    </div>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${getStatusColor(evidence.status)}`}>
                      {evidence.status.charAt(0).toUpperCase() + evidence.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mt-2">{evidence.outcome}</p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-2 italic">"{evidence.remarks}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mock Evidence History */}
        {currentStep === 1 && selectedLearner && (
          <div className="bg-white rounded-lg shadow p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Previous Evidence</h2>
            <div className="space-y-2 sm:space-y-3">
              {mockEvidenceHistory.map(evidence => (
                <div key={evidence.id} className="border border-gray-200 rounded-lg p-3 sm:p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-indigo-100 flex items-center justify-center mr-2 sm:mr-3">
                        {getTypeIcon(evidence.type)}
                      </div>
                      <div>
                        <p className="font-semibold text-xs sm:text-sm">{evidence.competency}</p>
                        <p className="text-[10px] sm:text-xs text-gray-600">{evidence.date}</p>
                      </div>
                    </div>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${getStatusColor(evidence.status)}`}>
                      {evidence.status.charAt(0).toUpperCase() + evidence.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mt-2">{evidence.outcome}</p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-2 italic">"{evidence.remarks}"</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CBCEvidenceUpload;
