import React from 'react';
import { UserPlus, Eye, Users, Briefcase } from 'lucide-react';

const Recruitment: React.FC = () => {
  const jobPostings = [
    { id: 1, title: 'Software Developer', department: 'Engineering', type: 'Full-time', applications: 25, status: 'Active' },
    { id: 2, title: 'Marketing Manager', department: 'Marketing', type: 'Full-time', applications: 18, status: 'Active' },
    { id: 3, title: 'Sales Representative', department: 'Sales', type: 'Full-time', applications: 12, status: 'Draft' },
  ];

  const candidates = [
    { id: 1, name: 'Alice Johnson', position: 'Software Developer', status: 'Interview Scheduled', stage: 'Technical Round' },
    { id: 2, name: 'Bob Smith', position: 'Marketing Manager', status: 'Under Review', stage: 'HR Screening' },
    { id: 3, name: 'Carol Brown', position: 'Sales Representative', status: 'Hired', stage: 'Completed' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Recruitment</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
          <UserPlus className="w-4 h-4 mr-2" />
          Post New Job
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Jobs</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Applications</p>
              <p className="text-2xl font-bold text-gray-900">55</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Eye className="w-8 h-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Interviews</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <UserPlus className="w-8 h-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Hired This Month</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Job Postings</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {jobPostings.map((job) => (
                <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-900">{job.title}</h3>
                      <p className="text-sm text-gray-500">{job.department} • {job.type}</p>
                      <p className="text-sm text-gray-500 mt-1">{job.applications} applications</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      job.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Candidates</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {candidates.map((candidate) => (
                <div key={candidate.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-900">{candidate.name}</h3>
                      <p className="text-sm text-gray-500">{candidate.position}</p>
                      <p className="text-sm text-gray-500 mt-1">{candidate.stage}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      candidate.status === 'Hired' 
                        ? 'bg-green-100 text-green-800' 
                        : candidate.status === 'Interview Scheduled'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {candidate.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recruitment;