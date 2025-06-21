import React from 'react';
import { MoreHorizontal } from 'lucide-react';

interface Meeting {
  title: string;
  date: string;
  time: string;
}

const MeetingSchedule: React.FC = () => {
  const meetings: Meeting[] = [
    { title: 'Project Kickoff', date: 'June 1, 2024', time: '10:00 AM' },
    { title: 'Weekly Team Sync', date: 'June 3, 2024', time: '02:00 PM' },
    { title: 'Client Presentation', date: 'June 10, 2024', time: '11:00 AM' },
    { title: 'Monthly Review', date: 'June 15, 2024', time: '03:00 PM' },
    { title: 'Weekly Review', date: 'June 20, 2024', time: '11:00 AM' },
    { title: 'Yearly Meeting', date: 'June 22, 2024', time: '09:00 AM' },
    { title: 'Strategy Planning', date: 'June 25, 2024', time: '02:00 PM' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Meeting Schedule</h2>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreHorizontal className="w-5 h-5 text-gray-500" />
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Meeting Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Meeting Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Meeting Time
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {meetings.map((meeting, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {meeting.title}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {meeting.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {meeting.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MeetingSchedule;