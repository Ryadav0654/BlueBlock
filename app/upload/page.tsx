"use client";
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, Upload, MapPin, FileText, Camera, CheckCircle } from 'lucide-react';

const UploadProject = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    projectName: '',
    panchayat: '',
    projectLead: '',
    contact: '',
    ecosystem: '',
    boundaries: null as File | null,
    droneData: null as File | null,
    sitePhotos: null as File | null,
    biomassData: null as File | null,
    communityAgreement: null as File | null
  });

  const handleConfirm = () => {
    alert('Data secured and submitted successfully! Your project will be reviewed shortly.\n\n' +
      'hash: 0x1234567890abcdef123890abcdef1234567890abcdef1267890abcdef'
    );
    setCurrentStep(1);
  };

  const steps = [
    { number: 1, title: 'Project Details', icon: FileText },
    { number: 2, title: 'Define Boundaries', icon: MapPin },
    { number: 3, title: 'Upload Evidence', icon: Upload },
    { number: 4, title: 'Review & Submit', icon: CheckCircle }
  ];

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 text-gray-800">
            <h3 className="text-xl font-semibold text-slate-900">Project Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Project Name *
                </label>
                <input
                  type="text"
                  value={formData.projectName}
                  onChange={(e) => handleInputChange('projectName', e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="e.g., Sundarbans Mangrove Restoration"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Panchayat/Village *
                </label>
                <input
                  type="text"
                  value={formData.panchayat}
                  onChange={(e) => handleInputChange('panchayat', e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="e.g., Gosaba Panchayat"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Project Lead *
                </label>
                <input
                  type="text"
                  value={formData.projectLead}
                  onChange={(e) => handleInputChange('projectLead', e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  value={formData.contact}
                  onChange={(e) => handleInputChange('contact', e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Ecosystem Type *
              </label>
              <select
                value={formData.ecosystem}
                onChange={(e) => handleInputChange('ecosystem', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-700"
              >
                <option value="">Select ecosystem type</option>
                <option value="mangrove">Mangrove</option>
                <option value="seagrass">Seagrass</option>
                <option value="saltmarsh">Salt Marsh</option>
                <option value="coastal_wetland">Coastal Wetland</option>
              </select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-900">Define Project Boundaries</h3>
            
            <div className="bg-slate-100 rounded-lg p-8 text-center">
              <MapPin className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-slate-700 mb-2">Interactive Map Tool</h4>
              <p className="text-slate-600 mb-6">
                Draw a polygon over your project area or upload a KML/GeoJSON file
              </p>
              
              <div className="space-y-4">
                <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-500 transition-colors">
                  Open Map Tool
                </button>
                
                <div className="text-sm text-slate-500">or</div>
                
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 hover:border-orange-500 transition-colors cursor-pointer flex items-center justify-center">
                  <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <input type="file" onChange={(e) => {
                    e.preventDefault();
                    const file = e.target.files?.[0] as File;
                    if (file) {
                      setFormData(prev => ({ ...prev, boundaries: file }));
                    }
                  }} className="text-md text-slate-600 "/>
                </div>
              </div>
            </div>

            {formData.boundaries !== null && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-orange-500" />
                  <span className="text-sm font-medium text-orange-800">Boundaries defined successfully</span>
                </div>
                <p className="text-sm text-orange-700 mt-1">Area: ~450 hectares</p>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-900">Upload Evidence</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Drone Orthomosaic */}
              <div className="bg-white border-2 border-slate-200 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Camera className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Drone Orthomosaic</h4>
                    <p className='text-sm text-slate-600'>Upload a drone orthomosaic</p>
                  </div>
                </div>
                
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 hover:border-orange-500 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <input type="file" onChange={(e) => {
                    e.preventDefault();
                    const file = e.target.files?.[0] as File;
                    if (file) {
                      setFormData(prev => ({ ...prev, droneData: file }));
                    }
                  }} className="text-md text-slate-600 "/>
                </div>

                {formData.droneData && (
                  <div className="mt-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-orange-500" />
                      <span className="text-sm text-orange-800">✅ GeoData Found</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Site Photos */}
              <div className="bg-white border-2 border-slate-200 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-seafoam-100 rounded-lg flex items-center justify-center">
                    <Camera className="h-5 w-5 text-seafoam-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Site Photos</h4>
                    <p className="text-sm text-slate-600">JPG/HEIC format</p>
                  </div>
                </div>
                
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 hover:border-seafoam-400 transition-colors cursor-pointer">
                  <Camera className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <input type="file" onChange={(e) => {
                    e.preventDefault();
                    const file = e.target.files?.[0] as File;
                    if (file) {
                      setFormData(prev => ({ ...prev, sitePhotos: file}));
                    }
                  }} className="text-md text-slate-600 "/>
                </div>
              </div>

              {/* Biomass Data */}
              <div className="bg-white border-2 border-slate-200 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Biomass Data</h4>
                    <p className="text-sm text-slate-600">CSV/XLSX format</p>
                  </div>
                </div>
                
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 hover:border-yellow-400 transition-colors cursor-pointer">
                  <FileText className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <input type="file"
                  placeholder="Upload Biomass Data"
                  onChange={(e) => {
                    e.preventDefault();
                    const file = e.target.files?.[0] as File;
                    if (file) {
                      setFormData(prev => ({ ...prev, biomassData: file }));
                    }
                  }} className="text-md text-slate-600 "/>
                </div>

                {formData.biomassData && (
                  <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm text-yellow-800">✅ Columns 'Species', 'Height' match template</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Community Agreement */}
              <div className="bg-white border-2 border-slate-200 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-coral-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Community Agreement</h4>
                    <p className="text-sm text-slate-600">PDF format</p>
                  </div>
                </div>
                
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 hover:border-coral-400 transition-colors cursor-pointer">
                  <FileText className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <input type="file" onChange={(e) => {
                    e.preventDefault();
                    const file = e.target.files?.[0] as File;
                    if (file) {
                      setFormData(prev => ({ ...prev, communityAgreement: file }));
                    }
                  }} className="text-md text-slate-600 "/>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-900">Review & Submit</h3>
            
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-semibold text-slate-900 mb-4">Project Summary</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-slate-700">Project Name:</span>
                  <span className="ml-2 text-slate-600">{formData.projectName || 'Not specified'}</span>
                </div>
                <div>
                  <span className="font-medium text-slate-700">Location:</span>
                  <span className="ml-2 text-slate-600">{formData.panchayat || 'Not specified'}</span>
                </div>
                <div>
                  <span className="font-medium text-slate-700">Project Lead:</span>
                  <span className="ml-2 text-slate-600">{formData.projectLead || 'Not specified'}</span>
                </div>
                <div>
                  <span className="font-medium text-slate-700">Ecosystem:</span>
                  <span className="ml-2 text-slate-600 capitalize">{formData.ecosystem || 'Not specified'}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <h4 className="font-semibold text-slate-900 mb-4">Blockchain Security Notice</h4>
              <p className="text-slate-600 mb-4">
                Your data will be cryptographically hashed and recorded on-chain to ensure it's immutable. 
                This creates a permanent, auditable record of your submission that cannot be tampered with.
              </p>
              
              <div className="bg-white border border-orange-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-orange-500" />
                  <span className="text-orange-800 font-medium">Data will be secured on blockchain</span>
                </div>
                <div className="flex items-center space-x-2 text-sm mt-1">
                  <CheckCircle className="h-4 w-4 text-orange-500" />
                  <span className="text-orange-800 font-medium">Immutable verification record</span>
                </div>
                <div className="flex items-center space-x-2 text-sm mt-1">
                  <CheckCircle className="h-4 w-4 text-orange-500" />
                  <span className="text-orange-800 font-medium">Transparent audit trail</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Submit Your Project</h1>
          <p className="text-slate-600">Upload your restoration project for verification and carbon credit generation</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {steps.map((step) => {
              const Icon = step.icon;
              const isCompleted = currentStep > step.number;
              const isCurrent = currentStep === step.number;
              
              return (
                <div key={step.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                    isCompleted
                      ? 'bg-orange-500 border-orange-500 text-white'
                      : isCurrent
                      ? 'border-orange-500 text-orange-500 bg-white'
                      : 'border-slate-300 text-slate-400 bg-white'
                  }`}>
                    {isCompleted ? (
                      <Check className="h-6 w-6" />
                    ) : (
                      <Icon className="h-6 w-6" />
                    )}
                  </div>
                  
                  <div className="ml-3 hidden sm:block">
                    <div className={`text-sm font-medium ${
                      isCurrent ? 'text-orange-500' : isCompleted ? 'text-slate-900' : 'text-slate-500'
                    }`}>
                      Step {step.number}
                    </div>
                    <div className={`text-xs ${
                      isCurrent ? 'text-orange-500' : isCompleted ? 'text-slate-700' : 'text-slate-500'
                    }`}>
                      {step.title}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-8">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              currentStep === 1
                ? 'text-slate-400 cursor-not-allowed'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Previous</span>
          </button>

          {currentStep < 4 ? (
            <button
              onClick={handleNext}
              className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-gray-300 text-white px-6 py-3 rounded-lg font-medium hover:from-orange-500 hover:to-seafoam-600 transition-all duration-200 shadow-lg hover:shadow-orange-500/25"
            >
              <span>Next Step</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : (
            <button className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-seafoam-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-500 hover:to-seafoam-600 transition-all duration-200 shadow-xl hover:shadow-orange-500/25" onClick={handleConfirm}>
              <span>Confirm & Secure Data</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadProject;