import React from 'react';
import { Plus, Upload, BarChart3, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: number;
  name: string;
  location: string;
  area: string;
  status: 'verified' | 'under_review' | 'awaiting_data';
  submittedDate: string;
  creditsGenerated: number;
  fundingReceived: number;
}
const NGODashboard = () => {
  const projects: Project[] = [
    {
      id: 1,
      name: 'Sundarbans Mangrove Restoration',
      location: 'West Bengal',
      area: '450 Ha',
      status: 'verified',
      submittedDate: '2024-12-15',
      creditsGenerated: 1250,
      fundingReceived: 156250
    },
    {
      id: 2,
      name: 'Coastal Protection Initiative',
      location: 'West Bengal',
      area: '280 Ha',
      status: 'under_review',
      submittedDate: '2025-01-10',
      creditsGenerated: 0,
      fundingReceived: 0
    },
    {
      id: 3,
      name: 'Biodiversity Conservation Project',
      location: 'West Bengal',
      area: '150 Ha',
      status: 'awaiting_data',
      submittedDate: '2025-01-05',
      creditsGenerated: 0,
      fundingReceived: 0
    }
  ];

  const getStatusInfo = (status: Project['status']) => {
    switch (status) {
      case 'verified':
        return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100', label: 'Verified' };
      case 'under_review':
        return { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Under Review' };
      case 'awaiting_data':
        return { icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-100', label: 'Awaiting Data' };
      default:
        return { icon: Clock, color: 'text-slate-600', bg: 'bg-slate-100', label: 'Unknown' };
    }
  };

  return (
    <div className="space-y-8 bg-white p-8 min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Project Management</h1>
          <p className="text-slate-600 mt-2">Track your restoration projects and carbon credit generation</p>
        </div>
        <div className="text-sm text-orange-500 border border-orange-300 rounded-full bg-orange-50 px-4 py-2">
          Priya Sharma • Bengal Conservation Society
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-2xl font-bold text-slate-900">3</div>
          <div className="text-sm text-slate-600">Active Projects</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-2xl font-bold text-orange-500">1,250</div>
          <div className="text-sm text-slate-600">Credits Generated</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-2xl font-bold text-slate-900">880 Ha</div>
          <div className="text-sm text-slate-600">Area Under Restoration</div>
        </div>
        {/* <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="text-2xl font-bold text-gray-700">₹1.56L</div>
          <div className="text-sm text-slate-600">Funding Received</div>
        </div> */}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/upload"
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-orange-50 to-seafoam-50 border-2 border-orange-200 rounded-xl hover:from-orange-100 hover:to-seafoam-100 transition-all duration-200"
          >
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
              <Plus className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="font-semibold text-slate-900">New Project</div>
              <div className="text-sm text-slate-600">Submit restoration project</div>
            </div>
          </Link>

          <button className="flex items-center space-x-3 p-4 bg-slate-50 border-2 border-slate-200 rounded-xl hover:bg-slate-100 transition-all duration-200">
            <div className="w-12 h-12 bg-slate-500 rounded-xl flex items-center justify-center">
              <Upload className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="font-semibold text-slate-900">Upload Data</div>
              <div className="text-sm text-slate-600">Add monitoring data</div>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-slate-50 border-2 border-slate-200 rounded-xl hover:bg-slate-100 transition-all duration-200">
            <div className="w-12 h-12 bg-slate-500 rounded-xl flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="font-semibold text-slate-900">View Reports</div>
              <div className="text-sm text-slate-600">Impact analysis</div>
            </div>
          </button>
        </div>
      </div>

      {/* Projects List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Your Projects</h2>
        </div>
        
        <div className="divide-y divide-slate-200">
          {projects.map(project => {
            const statusInfo = getStatusInfo(project.status);
            const StatusIcon = statusInfo.icon;

            return (
              <div key={project.id} className="p-6 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${statusInfo.bg} ${statusInfo.color} flex items-center space-x-1`}>
                        <StatusIcon className="h-4 w-4" />
                        <span>{statusInfo.label}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-slate-600">
                      <div>
                        <span className="font-medium">Location:</span> {project.location}
                      </div>
                      <div>
                        <span className="font-medium">Area:</span> {project.area}
                      </div>
                      <div>
                        <span className="font-medium">Submitted:</span> {project.submittedDate}
                      </div>
                      <div>
                        <span className="font-medium">Credits:</span> 
                        {project.creditsGenerated > 0 
                          ? <span className="text-orange-500 font-semibold"> {project.creditsGenerated} BCT</span>
                          : <span className="text-slate-400"> Pending</span>
                        }
                      </div>
                    </div>

                    {/* {project.fundingReceived > 0 && (
                      <div className="mt-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="text-sm text-orange-800">
                          💰 Funding Received: <span className="font-semibold">₹{project.fundingReceived.toLocaleString()}</span>
                        </div>
                      </div>
                    )} */}

                    {project.status === 'awaiting_data' && (
                      <div className="mt-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="text-sm text-orange-800">
                          ⚠️ Action Required: Please upload missing drone orthomosaic data
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2 ml-6">
                    <button className="px-4 py-2 text-orange-500 border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors">
                      View Details
                    </button>
                    {project.status === 'awaiting_data' && (
                      <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                        Upload Data
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default NGODashboard;