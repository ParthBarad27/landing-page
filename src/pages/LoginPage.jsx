import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email: formData.email });
    navigate('/dashboard');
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
          <h1 className="text-2xl font-bold text-white text-center mb-1">Login</h1>
          <p className="text-[#9E9E9E] text-center text-sm mb-8">Welcome back</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white mb-2">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full bg-[#2D2D33] border border-[#3B3B42] rounded-lg px-4 py-3 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition min-h-[44px]"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white mb-2">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
                className="w-full bg-[#2D2D33] border border-[#3B3B42] rounded-lg px-4 py-3 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition min-h-[44px]"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-lg btn-gradient font-semibold text-white transition-all duration-300 hover:scale-[1.01] hover:shadow-glow min-h-[44px]"
            >
              Login
            </button>
          </form>

          <p className="text-center text-[#9E9E9E] text-sm mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-[#FF9898] hover:text-[#FFB0B0] font-semibold transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
