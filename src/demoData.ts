// Demo profile for ProfileManagement
export const demoProfile = {
  name: 'Jhon Smith',
  email: 'jhon.smith@company.com',
  phone: '+1 (555) 123-4567',
  position: 'Senior Software Developer',
  department: 'Engineering',
  location: 'New York, NY',
  joinDate: '2022-01-15',
  employeeId: 'EMP001',
  manager: 'Sarah Johnson',
  bio: 'Experienced software developer with 8+ years in full-stack development. Passionate about creating efficient and scalable applications.'
};
// Demo/mock data for dashboard and context
export const demoMeetings = [
  { title: 'Team Sync', date: '2025-07-17', time: '10:00' },
  { title: 'Project Review', date: '2025-07-18', time: '14:00' },
  { title: 'HR Update', date: '2025-07-19', time: '11:00' },
];
export const demoAbsent = [
  { name: 'Alice Johnson', status: 'Sick' },
  { name: 'Bob Smith', status: 'Vacation' },
];
export const demoNotifications = [
  {
    id: 1,
    name: 'Admin',
    message: 'Payroll processed',
    action: 'View',
    time: '09:00',
    type: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    read: false
  },
  {
    id: 2,
    name: 'HR',
    message: 'Leave approved',
    action: 'Details',
    time: '08:30',
    type: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    read: true
  },
  {
    id: 3,
    name: 'System',
    message: 'Error processing attendance',
    action: 'Fix',
    time: '07:00',
    type: 'error',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    read: false
  }
];
export const demoAnnouncements = [
  { title: 'Holiday Notice', startDate: '2025-07-20', endDate: '2025-07-21', description: 'Office closed for holiday.' },
  { title: 'New Policy', startDate: '2025-07-15', endDate: '2025-07-31', description: 'Updated leave policy effective.' },
];
export const demoChartData = [
  { name: 'Week 1', Project: 10, Task: 20 },
  { name: 'Week 2', Project: 15, Task: 25 },
  { name: 'Week 3', Project: 12, Task: 18 },
  { name: 'Week 4', Project: 20, Task: 30 },
];
// This file is intentionally left blank. All data is now fetched from the backend API.
