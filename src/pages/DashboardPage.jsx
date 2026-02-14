import { Users, Activity, Building2, Globe, CheckCircle, Share2 } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useUsers } from '../utils/useUsers';
import { LoadingSpinner, ErrorMessage } from '../components/ui';
import '../styles/dashboard.css';

export default function DashboardPage() {
  const { users, loading, error } = useUsers();

  // Calculate dynamic stats from users data
  const totalUsers = users.length;
  const uniqueCompanies = new Set(users.map(user => user.company.name)).size;
  const uniqueCities = new Set(users.map(user => user.address.city)).size;
  const totalWebsites = users.filter(user => user.website).length;

  const stats = [
    {
      title: 'Total Users',
      value: totalUsers.toString(),
      icon: Users,
    },
    {
      title: 'Companies',
      value: uniqueCompanies.toString(),
      icon: Building2,
    },
    {
      title: 'Cities',
      value: uniqueCities.toString(),
      icon: Activity,
    },
    {
      title: 'Websites',
      value: totalWebsites.toString(),
      icon: Globe,
    },
  ];

  if (error) {
    return (
      <DashboardLayout>
        <div className="dashboard-container">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Dashboard</h1>
          </div>
          <div className="p-6">
            <ErrorMessage 
              message={`Failed to load dashboard data: ${error}`}
              onRetry={() => window.location.reload()}
            />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back! Here's your data overview.</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <LoadingSpinner size="lg" text="Loading dashboard..." />
          </div>
        ) : (
          <div className="px-8 pb-8">
            {/* Stats Grid */}
            <div className="stats-grid">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="stat-card animate-fade-in">
                    <div className="stat-icon-box">
                      <Icon size={44} strokeWidth={1.5} />
                    </div>
                    <p className="stat-label">{stat.title}</p>
                    <p className="stat-value">{stat.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
              {/* Top Companies - Left Column (spans 2 rows) */}
              <div className="lg:col-span-2 dashboard-card animate-slide-in-left">
                <h2 className="dashboard-card-title">Top Companies</h2>
                <p className="dashboard-card-subtitle">Companies sorted by user count</p>
                <div className="space-y-3">
                  {users.slice(0, 6).map((user, index) => (
                    <div key={user.id} className="list-item">
                      <div className="list-item-avatar">
                        {user.company.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="list-item-content">
                        <p className="list-item-title">{user.company.name}</p>
                        <p className="list-item-subtitle">{user.company.catchPhrase}</p>
                      </div>
                      <span className="badge badge-primary">Active</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statistics Card - Right Column */}
              <div className="dashboard-card animate-slide-in-right">
                <h2 className="dashboard-card-title">Statistics</h2>
                <div className="space-y-6">
                  <div className="progress-container">
                    <div className="progress-header">
                      <span className="progress-label">Users with Websites</span>
                      <span className="progress-value">{totalWebsites}/{totalUsers}</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${(totalWebsites/totalUsers)*100}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="progress-container">
                    <div className="progress-header">
                      <span className="progress-label">Cities Covered</span>
                      <span className="progress-value">{uniqueCities}</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${(uniqueCities/totalUsers)*100}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="progress-container">
                    <div className="progress-header">
                      <span className="progress-label">Company Diversity</span>
                      <span className="progress-value">{uniqueCompanies}</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${(uniqueCompanies/totalUsers)*100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* User Locations & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
              {/* Cities Distribution */}
              <div className="dashboard-card animate-slide-in-left">
                <h2 className="dashboard-card-title">Cities Distribution</h2>
                <div className="space-y-3">
                  {Array.from(new Set(users.map(u => u.address.city)))
                    .slice(0, 5)
                    .map((city, idx) => {
                      const count = users.filter(u => u.address.city === city).length;
                      return (
                        <div key={idx} className="progress-container">
                          <div className="progress-header">
                            <span className="progress-label">{city}</span>
                            <span className="progress-value">{count}</span>
                          </div>
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{ width: `${(count/totalUsers)*100}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="dashboard-card animate-slide-in-right">
                <h2 className="dashboard-card-title">Quick Actions</h2>
                <div className="space-y-4">
                  <button className="btn btn-primary w-full">
                    <Users size={18} />
                    Export Users Data
                  </button>
                  <button className="btn btn-secondary w-full">
                    <Share2 size={18} />
                    Generate Report
                  </button>
                  <button className="btn btn-secondary w-full">
                    <CheckCircle size={18} />
                    Verify All Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
