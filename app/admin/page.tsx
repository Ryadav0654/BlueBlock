'use client';
import React, { useState } from 'react';
import { Search, Filter, Eye, CheckCircle, XCircle, Clock, MessageCircle, Image, BarChart3 } from 'lucide-react';

const VerifierDashboard = () => {
//   const [selectedProject, setSelectedProject] = useState(null);

  const projects: Project[] = [
    {
      id: 1,
      name: 'Sundarbans Mangrove Restoration',
      submitter: 'Bengal Conservation Society',
      location: 'West Bengal',
      area: '450 Ha',
      submittedDate: '2025-01-10',
      status: 'under_review',
      priority: 'high',
      documents: ['Drone Orthomosaic', 'Biomass Data', 'Community Agreement'],
      estimatedCredits: 1250
    },
    {
      id: 2,
      name: 'Pichavaram Seagrass Initiative',
      submitter: 'Tamil Nadu Marine Foundation',
      location: 'Tamil Nadu',
      area: '280 Ha',
      submittedDate: '2025-01-08',
      status: 'awaiting_data',
      priority: 'medium',
      documents: ['Site Photos', 'Species Survey'],
      estimatedCredits: 720
    },
    {
      id: 3,
      name: 'Chilika Lake Restoration',
      submitter: 'Odisha Wetlands Trust',
      location: 'Odisha',
      area: '600 Ha',
      submittedDate: '2025-01-05',
      status: 'verified',
      priority: 'high',
      documents: ['Complete Documentation'],
      estimatedCredits: 1580
    }
  ];

interface Project {
    id: number;
    name: string;
    submitter: string;
    location: string;
    area: string;
    submittedDate: string;
    status: 'under_review' | 'awaiting_data' | 'verified' | 'rejected';
    priority: 'high' | 'medium' | 'low';
    documents: string[];
    estimatedCredits: number;
}

type ProjectStatus = Project['status'];

const getStatusColor = (status: ProjectStatus): string => {
    switch (status) {
        case 'under_review': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'awaiting_data': return 'bg-orange-100 text-orange-800 border-orange-200';
        case 'verified': return 'bg-teal-100 text-teal-800 border-teal-200';
        case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
        default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
};

  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case 'under_review': return <Clock className="h-4 w-4" />;
      case 'awaiting_data': return <MessageCircle className="h-4 w-4" />;
      case 'verified': return <CheckCircle className="h-4 w-4" />;
      case 'rejected': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8 bg-white p-8 min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900">Verification Hub</h1>
        <div className="text-sm text-orange-600 border border-orange-300 rounded-full bg-orange-50 px-4 py-2">
          Dr. Anand Sharma • NCCR Scientific Verifier
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-2xl font-bold text-slate-900">12</div>
          <div className="text-sm text-slate-600">Pending Review</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-2xl font-bold text-teal-600">34</div>
          <div className="text-sm text-slate-600">Verified This Month</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-2xl font-bold text-orange-600">5</div>
          <div className="text-sm text-slate-600">Awaiting Data</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-2xl font-bold text-slate-900">96%</div>
          <div className="text-sm text-slate-600">Accuracy Rate</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl text-gray-700 shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50">
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Projects Kanban */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* New Submissions */}
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900 flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            New Submissions
          </h3>
          {projects
            .filter(p => p.status === 'under_review')
            .map(project => (
              <div key={project.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-slate-900">{project.name}</h4>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)} flex items-center space-x-1`}>
                      {getStatusIcon(project.status)}
                      <span>Under Review</span>
                    </div>
                  </div>
                  
                  <div className="text-sm text-slate-600 space-y-1">
                    <div>📍 {project.location}</div>
                    <div>🏢 {project.submitter}</div>
                    <div>📏 {project.area}</div>
                    <div>📅 {project.submittedDate}</div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-sm font-medium text-teal-600">
                      {project.estimatedCredits} BCT
                    </span>
                    <div className="flex space-x-2">
                      <button onClick={() => {
                        alert(`Approving project: ${project.name}`);
                        window.location.href = "/marketplace";
                        
                      }} className='bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg text-xs transition-colors'>
                        Approve
                      </button>
                      <button className="p-2 text-slate-400 hover:text-teal-600 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-teal-600 transition-colors">
                        <Image className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-teal-600 transition-colors">
                        <BarChart3 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Awaiting More Data */}
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900 flex items-center">
            <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
            Awaiting More Data
          </h3>
          {projects
            .filter(p => p.status === 'awaiting_data')
            .map(project => (
              <div key={project.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-slate-900">{project.name}</h4>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)} flex items-center space-x-1`}>
                      {getStatusIcon(project.status)}
                      <span>Awaiting Data</span>
                    </div>
                  </div>
                  
                  <div className="text-sm text-slate-600 space-y-1">
                    <div>📍 {project.location}</div>
                    <div>🏢 {project.submitter}</div>
                    <div>📏 {project.area}</div>
                    <div>📅 {project.submittedDate}</div>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                    <div className="text-xs font-medium text-orange-800 mb-1">Missing Documents:</div>
                    <div className="text-xs text-orange-700">Drone orthomosaic GeoTIFF required</div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-sm font-medium text-teal-600">
                      {project.estimatedCredits} BCT
                    </span>
                    <button className="px-3 py-1 bg-orange-500 text-white rounded-lg text-xs hover:bg-orange-600 transition-colors">
                      Request Data
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Verified */}
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900 flex items-center">
            <div className="w-3 h-3 bg-teal-500 rounded-full mr-2"></div>
            Verified
          </h3>
          {projects
            .filter(p => p.status === 'verified')
            .map(project => (
              <div key={project.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-slate-900">{project.name}</h4>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)} flex items-center space-x-1`}>
                      {getStatusIcon(project.status)}
                      <span>Verified</span>
                    </div>
                  </div>
                  
                  <div className="text-sm text-slate-600 space-y-1">
                    <div>📍 {project.location}</div>
                    <div>🏢 {project.submitter}</div>
                    <div>📏 {project.area}</div>
                    <div>📅 {project.submittedDate}</div>
                  </div>

                  <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
                    <div className="text-xs font-medium text-teal-800 mb-1">Blockchain Hash:</div>
                    <div className="text-xs text-teal-700 font-mono">0x4a7b...c8d2</div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-sm font-medium text-teal-600">
                      {project.estimatedCredits} BCT Issued
                    </span>
                    <button className="px-3 py-1 bg-teal-500 text-white rounded-lg text-xs hover:bg-teal-600 transition-colors">
                      View Report
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default VerifierDashboard;