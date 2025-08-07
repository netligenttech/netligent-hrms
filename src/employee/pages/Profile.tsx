// // import { User2 as User, Mail, Phone, MapPin, Calendar, Briefcase } from 'lucide-react';
// import React, { useState } from 'react';
// import Card from '../components/common/Card';
// import Button from '../components/common/Button';
// import { useApp } from '../context/AppContext';

// const Profile: React.FC = () => {
//   const { user, setUser } = useApp(); // Assume you have setUser to update context
//   const [activeTab, setActiveTab] = useState('personal');
//   const [isEditing, setIsEditing] = useState(false);

//   const [formData, setFormData] = useState({
//     name: user?.name ?? '',
//     email: user?.email ?? '',
//     phone: user?.phone ?? '',
//     address: user?.address ?? '',
//     dateOfBirth: user?.dateOfBirth ?? '',
//     emergencyContact: user?.emergencyContact ?? '',
//     position: user?.position ?? '',
//     department: user?.department ?? '',
//     employeeId: user?.employeeId ?? '',
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSave = () => {
//     // You can also call an API here to save the profile
//     setUser({ ...user, ...formData }); // Update context (if setUser exists)
//     setIsEditing(false);
//   };

//   const handleCancel = () => {
//     // Reset form to original values
//     setFormData({
//       name: user?.name ?? '',
//       email: user?.email ?? '',
//       phone: user?.phone ?? '',
//       address: user?.address ?? '',
//       dateOfBirth: user?.dateOfBirth ?? '',
//       emergencyContact: user?.emergencyContact ?? '',
//       position: user?.position ?? '',
//       department: user?.department ?? '',
//       employeeId: user?.employeeId ?? '',
//     });
//     setIsEditing(false);
//   };

//   return (
//     <div className="space-y-6">
//       <Card>
//         <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
//           <div className="relative">
//             <img
//               src={user?.avatar ?? '/default-avatar.png'}
//               alt={user?.name ?? 'User Avatar'}
//               className="w-24 h-24 rounded-full object-cover ring-4 ring-gray-100"
//             />
//             <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-900 rounded-full border-4 border-white"></div>
//           </div>
//           <div className="text-center md:text-left flex-1">
//             {!isEditing ? (
//               <>
//                 <h1 className="text-2xl font-bold text-black">{user?.name ?? 'No Name'}</h1>
//                 <p className="text-lg text-black">{user?.position ?? 'No Position'}</p>
//                 <p className="text-sm text-black">{user?.department ?? 'No Department'}</p>
//                 <p className="text-sm text-black">Email: {user?.email ?? 'N/A'}</p>
//                 <p className="text-sm text-black">Phone: {user?.phone ?? 'N/A'}</p>
//                 <p className="text-sm text-black">Address: {user?.address ?? 'N/A'}</p>
//                 <p className="text-sm text-black">DOB: {user?.dateOfBirth ?? 'N/A'}</p>
//                 <p className="text-sm text-black">Emergency Contact: {user?.emergencyContact ?? 'N/A'}</p>
//               </>
//             ) : (
//               <div className="space-y-2">
//                 <input
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   className="w-full border rounded px-3 py-2"
//                   placeholder="Full Name"
//                 />
//                 <input
//                   name="position"
//                   value={formData.position}
//                   onChange={handleChange}
//                   className="w-full border rounded px-3 py-2"
//                   placeholder="Position"
//                 />
//                 <input
//                   name="department"
//                   value={formData.department}
//                   onChange={handleChange}
//                   className="w-full border rounded px-3 py-2"
//                   placeholder="Department"
//                 />
//                 <input
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   className="w-full border rounded px-3 py-2"
//                   placeholder="Email"
//                   type="email"
//                 />
//                 <input
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="w-full border rounded px-3 py-2"
//                   placeholder="Phone"
//                   type="tel"
//                 />
//                 <input
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   className="w-full border rounded px-3 py-2"
//                   placeholder="Address"
//                 />
//                 <input
//                   name="dateOfBirth"
//                   value={formData.dateOfBirth}
//                   onChange={handleChange}
//                   className="w-full border rounded px-3 py-2"
//                   placeholder="Date of Birth"
//                   type="date"
//                 />
//                 <input
//                   name="emergencyContact"
//                   value={formData.emergencyContact}
//                   onChange={handleChange}
//                   className="w-full border rounded px-3 py-2"
//                   placeholder="Emergency Contact"
//                 />
//               </div>
//             )}
//             <p className="text-sm text-blue-600 mt-1">ID: {user?.employeeId ?? 'N/A'}</p>
//           </div>
//           {!isEditing ? (
//             <Button variant="primary" onClick={() => setIsEditing(true)}>
//               Edit Profile
//             </Button>
//           ) : (
//             <div className="space-x-2">
//               <Button variant="primary" onClick={handleSave}>Save</Button>
//               <Button variant="outline" onClick={handleCancel}>Cancel</Button>
//             </div>
//           )}
//         </div>
//       </Card>

//       {/* Tabs */}
//       {/* ... existing tab rendering ... */}

//     </div>
//   );
// };

// export default Profile;


import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
// import { User2 as User, Mail, Phone, MapPin, Calendar, Briefcase } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, setUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    address: user?.address ?? '',
    dateOfBirth: user?.dateOfBirth ?? '',
    emergencyContact: user?.emergencyContact ?? '',
    position: user?.position ?? '',
    department: user?.department ?? '',
    employeeId: user?.employeeId ?? '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUser({ ...user, ...formData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
      address: user?.address ?? '',
      dateOfBirth: user?.dateOfBirth ?? '',
      emergencyContact: user?.emergencyContact ?? '',
      position: user?.position ?? '',
      department: user?.department ?? '',
      employeeId: user?.employeeId ?? '',
    });
    setIsEditing(false);
  };

  return (
    <div className="p-6 sm:p-8 lg:p-12 bg-gray-100 min-h-screen space-y-8">
      <Card className="p-6 sm:p-10 rounded-2xl shadow-lg border bg-white">
        <div className="flex flex-col md:flex-row md:items-start md:space-x-8 space-y-6 md:space-y-0">
          {/* Avatar */}
          <div className="relative">
            <img
              src={user?.avatar ?? '/default-avatar.png'}
              alt={user?.name ?? 'User Avatar'}
              className="w-28 h-28 rounded-full object-cover ring-4 ring-blue-200 shadow-md"
            />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white shadow-sm"></span>
          </div>

          {/* Info Section */}
          <div className="flex-1 space-y-2">
            {!isEditing ? (
              <>
                <h1 className="text-3xl font-bold text-gray-800">{user?.name || 'No Name'}</h1>
                <p className="text-lg text-gray-600">{user?.position || 'No Position'}</p>
                <p className="text-sm text-gray-500">{user?.department || 'No Department'}</p>

                <div className="grid sm:grid-cols-2 gap-4 mt-4 text-sm text-gray-700">
                  <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
                  <p><strong>Phone:</strong> {user?.phone || 'N/A'}</p>
                  <p><strong>Address:</strong> {user?.address || 'N/A'}</p>
                  <p><strong>DOB:</strong> {user?.dateOfBirth || 'N/A'}</p>
                  <p><strong>Emergency Contact:</strong> {user?.emergencyContact || 'N/A'}</p>
                </div>

                <p className="text-sm text-blue-600 mt-3">Employee ID: {user?.employeeId || 'N/A'}</p>
              </>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name', name: 'name' },
                  { label: 'Position', name: 'position' },
                  { label: 'Department', name: 'department' },
                  { label: 'Email', name: 'email', type: 'email' },
                  { label: 'Phone', name: 'phone', type: 'tel' },
                  { label: 'Address', name: 'address' },
                  { label: 'Date of Birth', name: 'dateOfBirth', type: 'date' },
                  { label: 'Emergency Contact', name: 'emergencyContact' }
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-600 mb-1">{field.label}</label>
                    <input
                      name={field.name}
                      type={field.type || 'text'}
                      value={(formData as any)[field.name]}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      placeholder={field.label}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Buttons */}
            <div className="mt-6 flex gap-3">
              {!isEditing ? (
                <Button variant="primary" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button variant="primary" onClick={handleSave}>Save</Button>
                  <Button variant="outline" onClick={handleCancel}>Cancel</Button>
                </>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* You can add tab section or extra content here */}
    </div>
  );
};

export default Profile;
