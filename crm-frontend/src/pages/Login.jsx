import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://crm-backend-x8p5.onrender.com/api/users/login', form);
      localStorage.setItem('token', res.data.token);
      alert("Login Success!");
      navigate('/userdata');
    } catch (err) {
      setError(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-3">
        <h1 className="text-2xl font-bold text-center">CRM - Login</h1>
        {error && <p className="text-red-500 text-center">{error}</p>}
        <input className="w-full border p-2 rounded" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="w-full bg-green-600 text-white p-2 rounded">Login</button>
        <p className="text-center">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
      </form>
    </div>
  );
}