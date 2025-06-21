import React, { useState } from 'react';
import MeetingSchedule from '../components/MeetingSchedule';
import AbsentToday from '../components/AbsentToday';
import Calendar from '../components/Calendar';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Welcome back to your HR dashboard
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <MeetingSchedule />
          <AbsentToday />
        </div>
        <div>
          <Calendar />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;