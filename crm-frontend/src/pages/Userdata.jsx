import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Userdata() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  const fetchUsers = async () => {
    const res = await axios.get('https://crm-backend-x8p5.onrender.com/api/users/userdata', { headers });
    setUsers(res.data);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    await axios.delete(`https://crm-backend-x8p5.onrender.com/api/users/delete/${id}`, { headers });
    fetchUsers();
  };

  const handleEdit = async (user) => {
    const newName = prompt("Pudhu Name:", user.name);
    if (newName) {
      await axios.put(`https://crm-backend-x8p5.onrender.com/api/users/update/${user._id}`, { ...user, name: newName }, { headers });
      fetchUsers();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">CRM - Customer List</h1>
      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone</th>
              <th className="border p-2">Company</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td className="border p-2">{u.name}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.phone}</td>
                <td className="border p-2">{u.company}</td>
                <td className="border p-2 space-x-2">
                  <button onClick={() => handleEdit(u)} className="bg-yellow-400 px-2 rounded">Edit</button>
                  <button onClick={() => handleDelete(u._id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}