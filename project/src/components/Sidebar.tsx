import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  RotateCcw, 
  User, 
  Users, 
  UserCheck, 
  DollarSign, 
  FileText, 
  Settings, 
  LogOut 
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/');
  };

  // 👇 Skip rendering Sidebar on the signup page
const hiddenRoutes = ['/', '/signup'];
if (hiddenRoutes.includes(location.pathname)) return null;

  const menuItems = [
    { icon: RotateCcw, label: 'Leave Management', path: '/leave-management' },
    { icon: User, label: 'Profile Management', path: '/profile-management' },
    { icon: Users, label: 'Attendance', path: '/attendance' },
    { icon: UserCheck, label: 'Employee management', path: '/employee-management' },
    { icon: DollarSign, label: 'Payroll', path: '/payroll' },
    { icon: FileText, label: 'Recruitment', path: '/recruitment' },
    { icon: Settings, label: 'Setting', path: '/settings' },
  ];

  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-semibold text-gray-800">HR Dashboard</h1>
        </div>

        <nav className="flex-1 py-6">
          <ul className="space-y-2 px-4">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200"
          >
            <LogOut className="w-5 h-5 mr-3" to="/" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
