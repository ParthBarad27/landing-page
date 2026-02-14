import { useState, useEffect } from 'react';
import { Moon, Sun, Save } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useTheme } from '../utils/ThemeContext';
import { useAuth } from '../utils/AuthContext';

export default function SettingsPage() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  
  // Load from localStorage or use defaults
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    marketingEmails: false,
    privacyFirst: true,
  });
  
  const [showSuccess, setShowSuccess] = useState(false);

  // Load saved settings on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    const savedPreferences = localStorage.getItem('userPreferences');
    
    if (savedProfile) {
      setFormData(JSON.parse(savedProfile));
    } else if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
      });
    }
    
    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePreferenceChange = (key) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSave = () => {
    // Save profile to localStorage
    localStorage.setItem('userProfile', JSON.stringify(formData));
    
    // Save preferences to localStorage
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    
    // Show success message
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="p-6 bg-[#18181C] text-white min-h-screen">
        <h1 className="text-4xl font-bold mb-8">Settings</h1>

        <div className="max-w-2xl space-y-6">
          {/* Success Message */}
          {showSuccess && (
            <div className="bg-[#222228] border border-[#FF9898] rounded-xl p-4 flex items-center gap-3">
              <Save size={20} className="text-[#FF9898]" />
              <p className="text-white">✓ Settings saved successfully!</p>
            </div>
          )}

          {/* Profile Section */}
          <div className="bg-[#222228] border border-[#3B3B42] rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>

            <div className="space-y-4">
              {/* Name Input */}
              <div>
                <label className="block text-sm font-medium text-[#9E9E9E] mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-[#2D2D33] border border-[#3B3B42] rounded-xl px-4 py-3 text-white placeholder-[#9E9E9E] focus:border-[#FF9898] focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-[#9E9E9E] mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full bg-[#2D2D33] border border-[#3B3B42] rounded-xl px-4 py-3 text-white placeholder-[#9E9E9E] focus:border-[#FF9898] focus:outline-none transition-all duration-300"
                />
              </div>
            </div>
          </div>

          {/* Theme Section */}
          <div className="bg-[#222228] border border-[#3B3B42] rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Theme Settings</h2>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {isDark ? (
                  <Moon size={24} className="text-[#FF9898]" />
                ) : (
                  <Sun size={24} className="text-[#8054FF]" />
                )}
                <div>
                  <p className="font-semibold text-white">
                    {isDark ? 'Dark Mode' : 'Light Mode'}
                  </p>
                  <p className="text-sm text-[#9E9E9E]">
                    {isDark
                      ? 'Using dark theme'
                      : 'Using light theme'}
                  </p>
                </div>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={toggleTheme}
                className={`relative inline-flex h-8 w-16 items-center rounded-full transition-all duration-300 ${
                  isDark ? 'bg-gradient-primary' : 'bg-[#3B3B42]'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-300 ${
                    isDark ? 'translate-x-9' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="bg-[#222228] border border-[#3B3B42] rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Preferences</h2>

            <div className="space-y-4">
              {/* Notification Checkbox */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications}
                  onChange={() => handlePreferenceChange('emailNotifications')}
                  className="w-5 h-5 rounded bg-[#2D2D33] border-2 border-[#3B3B42] text-[#FF9898] cursor-pointer focus:ring-2 focus:ring-[#FF9898] focus:ring-offset-0"
                />
                <div className="flex-1">
                  <span className="text-white font-semibold group-hover:text-[#FF9898] transition-colors">Email Notifications</span>
                  <p className="text-sm text-[#9E9E9E]">Receive notifications about your account activity</p>
                </div>
              </label>

              {/* Marketing Checkbox */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={preferences.marketingEmails}
                  onChange={() => handlePreferenceChange('marketingEmails')}
                  className="w-5 h-5 rounded bg-[#2D2D33] border-2 border-[#3B3B42] text-[#FF9898] cursor-pointer focus:ring-2 focus:ring-[#FF9898] focus:ring-offset-0"
                />
                <div className="flex-1">
                  <span className="text-white font-semibold group-hover:text-[#FF9898] transition-colors">Marketing Emails</span>
                  <p className="text-sm text-[#9E9E9E]">Receive promotional content and updates</p>
                </div>
              </label>

              {/* Privacy Checkbox */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={preferences.privacyFirst}
                  onChange={() => handlePreferenceChange('privacyFirst')}
                  className="w-5 h-5 rounded bg-[#2D2D33] border-2 border-[#3B3B42] text-[#FF9898] cursor-pointer focus:ring-2 focus:ring-[#FF9898] focus:ring-offset-0"
                />
                <div className="flex-1">
                  <span className="text-white font-semibold group-hover:text-[#FF9898] transition-colors">Privacy First</span>
                  <p className="text-sm text-[#9E9E9E]">Prioritize privacy in all interactions</p>
                </div>
              </label>
            </div>
            
            {/* Save Preferences Button */}
            <button
              onClick={handleSave}
              className="w-full mt-6 px-6 py-3 bg-gradient-primary rounded-xl hover:opacity-90 transition-all duration-300 font-semibold text-white flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Save All Settings
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
