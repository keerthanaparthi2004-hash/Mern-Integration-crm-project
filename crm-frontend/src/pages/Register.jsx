import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", company: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.phone) {
      setError("Ellam fill pannu ma!");
      return;
    }
    try {
      await axios.post('https://crm-backend-x8p5.onrender.com/api/users/register', form);
      alert("Register Success!");
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-3">
        <h1 className="text-2xl font-bold text-center">CRM - Register</h1>
        {error && <p className="text-red-500 text-center">{error}</p>}
        <input className="w-full border p-2 rounded" placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className="w-full border p-2 rounded" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" onChange={e => setForm({ ...form, password: e.target.value })} />
        <input className="w-full border p-2 rounded" placeholder="Phone" onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input className="w-full border p-2 rounded" placeholder="Company" onChange={e => setForm({ ...form, company: e.target.value })} />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Register</button>
        <p className="text-center">Already have account? <Link to="/login" className="text-blue-600">Login</Link></p>
      </form>
    </div>
  );
}