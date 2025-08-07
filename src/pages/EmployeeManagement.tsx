import React, { useState, useEffect } from 'react';

interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  status: string;
  joinDate: string;
  salary: string;
  role: 'HR' | 'Employee';
}



const EmployeeManagement: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  // Fetch employees from backend API
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/employees/')
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(() => setEmployees([]));
  }, []);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    department: '',
    joinDate: '',
    salary: '',
    role: 'Employee',
    status: 'Active',
    password: '',
    confirmPassword: '',
  });
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add employee via backend API
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Kripya sahi email address enter karein.');
      return;
    }
    
    // Password validation
    if (!formData.password || !formData.confirmPassword) {
      setError('Password aur confirm password zaroori hain.');
      return;
    }
    if (formData.password.length < 8) {
      setError('Password kam se kam 8 characters ka hona chahiye.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords match nahi kar rahe hain.');
      return;
    }
    
    try {
      const res = await fetch('http://127.0.0.1:8000/api/employees/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        console.log('Error response:', errorData);
        
        if (errorData.email && errorData.email[0]?.includes('already exists')) {
          setError('Is email se pehle se ek employee exist karta hai. Kripya koi aur email use karein.');
        } else if (errorData.missing_fields) {
          setError(`Zaroori fields missing hain: ${errorData.missing_fields.join(', ')}`);
        } else if (errorData.details) {
          // Detailed validation errors handle karo
          const errorMessages = Object.entries(errorData.details).map(([field, errors]) => 
            `${field}: ${Array.isArray(errors) ? errors.join(', ') : errors}`
          );
          setError(`Validation errors: ${errorMessages.join('; ')}`);
        } else if (errorData.error) {
          setError(errorData.error);
        } else {
          setError('Employee add karne mein fail hua. Kripya saare fields check karein.');
        }
        return;
      }
      
      const newEmp = await res.json();
      setEmployees(prev => [...prev, newEmp]);
      setFormData({
        name: '',
        email: '',
        phone: '',
        position: '',
        department: '',
        joinDate: '',
        salary: '',
        role: 'Employee',
        status: 'Active',
        password: '',
        confirmPassword: '',
      });
      setShowModal(false);
    } catch {
      setError('Employee add karne mein fail hua');
    }
  };

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = (id: number) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  // Delete employee via backend API
  const confirmDelete = async () => {
    if (deleteId !== null) {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/employees/${deleteId}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Delete karne mein fail hua');
        setEmployees(prev => prev.filter(e => e.id !== deleteId));
      } catch {
        setError('Employee delete karne mein fail hua');
      }
    }
    setShowConfirm(false);
    setDeleteId(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setDeleteId(null);
  };



  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Employee Management</h1>

      <button
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => setShowModal(true)}
      >
        Employee Add Karein
      </button>

      <table className="w-full bg-white border rounded-md">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Naam</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Phone</th>
            <th className="p-3 text-left">Position</th>
            <th className="p-3 text-left">Department</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Join Date</th>
            <th className="p-3 text-left">Salary</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="border-t hover:bg-gray-50">
              <td className="p-3">{emp.id.toString().padStart(4, '0')}</td>
              <td className="p-3">{emp.name}</td>
              <td className="p-3">{emp.email}</td>
              <td className="p-3">{emp.phone}</td>
              <td className="p-3">{emp.position}</td>
              <td className="p-3">{emp.department}</td>
              <td className="p-3">{emp.role}</td>
              <td className="p-3">{emp.status}</td>
              <td className="p-3">{emp.joinDate}</td>
              <td className="p-3">{emp.salary}</td>
              <td className="p-3">
                <button
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Confirm Delete Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-[400px] max-w-full">
            <h3 className="text-lg font-bold mb-4">Delete Confirm Karein</h3>
            <p className="mb-6">Kya aap is employee profile ko delete karna chahte hain?</p>
            <div className="flex justify-end gap-3">
              <button onClick={cancelDelete} className="px-4 py-2 border rounded">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Add Employee */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-[500px] max-w-full">
            <h3 className="text-xl font-bold mb-4">Employee Add Karein</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block">Naam</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
                <div>
                  <label className="block">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
                <div>
                  <label className="block">Phone Number</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
                <div>
                  <label className="block">Position</label>
                  <input type="text" name="position" value={formData.position} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
                <div>
                  <label className="block">Department</label>
                  <input type="text" name="department" value={formData.department} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
                <div>
                  <label className="block">Role</label>
                  <select name="role" value={formData.role} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1">
                    <option value="Employee">Employee</option>
                    <option value="HR">HR</option>
                  </select>
                </div>
                <div>
                  <label className="block">Status</label>
                  <select name="status" value={formData.status} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="block">Join Date</label>
                  <input type="date" name="joinDate" value={formData.joinDate} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
                <div>
                  <label className="block">Salary</label>
                  <input type="text" name="salary" value={formData.salary} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
                <div>
                  <label className="block">Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
                <div>
                  <label className="block">Confirm Password</label>
                  <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 mt-1" required />
                </div>
              </div>
              {error && <div className="text-red-600 text-sm">{error}</div>}
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Add Karein</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagement;