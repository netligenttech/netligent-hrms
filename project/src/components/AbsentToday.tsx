import React from 'react';
import { MoreHorizontal } from 'lucide-react';

interface AbsentEmployee {
  name: string;
  status: string;
}

const AbsentToday: React.FC = () => {
  const absentEmployees: AbsentEmployee[] = [
    { name: 'John Doe', status: 'Absent' },
    { name: 'Jane Smith', status: 'Absent' },
    { name: 'Robert Johnson', status: 'Absent' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Absent Today</h2>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreHorizontal className="w-5 h-5 text-gray-500" />
        </button>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {absentEmployees.map((employee, index) => (
            <div key={index} className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-900">{employee.name}</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                {employee.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AbsentToday;