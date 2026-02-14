import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      login({ name: formData.name, email: formData.email });
      navigate('/dashboard');
    } else setErrors(newErrors);
  };

  return (
    <div className="min-h-screen bg-[#18181C] flex items-center justify-center px-4 py-12">
      <div className="absolute top-[15%] left-[10%] w-64 h-64 rounded-full bg-[#FF9898] opacity-10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-80 h-80 rounded-full bg-[#8054FF] opacity-10 blur-[100px] pointer-events-none" />

      <div className="relative w-full max-w-[420px]">
        <div className="flex justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">✦</span>
          </div>
          <span className="text-white font-bold text-xl self-center">Squid</span>
        </div>

        <div className="rounded-2xl border border-[#3B3B42] bg-[#222228] p-8 shadow-xl">
          <h1 className="text-2xl font-bold text-white text-center mb-1">Sign Up</h1>
          <p className="text-[#9E9E9E] text-center text-sm mb-8">Create a new account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white mb-2">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                className="w-full bg-[#2D2D33] border border-[#3B3B42] rounded-lg px-4 py-3 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition min-h-[44px]"
                placeholder="John Doe"
              />
              {errors.name && <p className="text-[#FF9898] text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white mb-2">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                className="w-full bg-[#2D2D33] border border-[#3B3B42] rounded-lg px-4 py-3 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition min-h-[44px]"
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-[#FF9898] text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white mb-2">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                className="w-full bg-[#2D2D33] border border-[#3B3B42] rounded-lg px-4 py-3 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition min-h-[44px]"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-[#FF9898] text-sm mt-1">{errors.password}</p>}
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-white mb-2">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                className="w-full bg-[#2D2D33] border border-[#3B3B42] rounded-lg px-4 py-3 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition min-h-[44px]"
                placeholder="••••••••"
              />
              {errors.confirmPassword && <p className="text-[#FF9898] text-sm mt-1">{errors.confirmPassword}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-lg btn-gradient font-semibold text-white transition-all duration-300 hover:scale-[1.01] hover:shadow-glow min-h-[44px]"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-[#9E9E9E] text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-[#FF9898] hover:text-[#FFB0B0] font-semibold transition-colors">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
