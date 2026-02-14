import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../utils/AuthContext';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCTA = () => {
    setIsOpen(false);
    navigate('/signup');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#18181C] border-b border-[#3B3B42]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-[72px]">
          <Link to="/" className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)' }}
            >
              <span className="text-white font-bold text-lg">✦</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:inline" style={{ fontFamily: 'Poppins, sans-serif' }}>Squid</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-[#9E9E9E] hover:text-white text-[15px] font-medium transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Home
            </Link>
            <Link to="/preview" className="text-[#9E9E9E] hover:text-white text-[15px] font-medium transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Preview
            </Link>
            {isAuthenticated && (
              <Link to="/dashboard" className="text-[#9E9E9E] hover:text-white text-[15px] font-medium transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Dashboard
              </Link>
            )}
            <button
              onClick={handleCTA}
              className="px-6 py-2.5 rounded-lg font-semibold text-[15px] text-white transition-all duration-300 hover:opacity-95 hover:shadow-[0_0_20px_rgba(255,152,152,0.3)]"
              style={{ background: 'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)', fontFamily: 'Poppins, sans-serif' }}
            >
              Download Template
            </button>
          </nav>

          <button
            className="md:hidden p-2 text-white rounded-lg hover:bg-[#222228] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-[#3B3B42] flex flex-col gap-1">
            <Link to="/" className="py-3 px-4 text-[#9E9E9E] hover:text-white hover:bg-[#222228] rounded-lg transition" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/preview" className="py-3 px-4 text-[#9E9E9E] hover:text-white hover:bg-[#222228] rounded-lg transition" onClick={() => setIsOpen(false)}>Preview</Link>
            {isAuthenticated && (
              <Link to="/dashboard" className="py-3 px-4 text-[#9E9E9E] hover:text-white hover:bg-[#222228] rounded-lg transition" onClick={() => setIsOpen(false)}>Dashboard</Link>
            )}
            <button onClick={handleCTA} className="mt-2 mx-4 py-3 rounded-lg font-semibold text-center text-white" style={{ background: 'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)' }}>
              Download Template
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
