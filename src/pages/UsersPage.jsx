import { useState } from 'react';
import { Eye, Users as UsersIcon } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useUsers } from '../utils/useUsers';
import { LoadingSpinner, ErrorMessage, EmptyState, Modal } from '../components/ui';

export default function UsersPage() {
  const { users, loading, error } = useUsers();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const itemsPerPage = 10;

  // Filter users by search
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortBy === 'asc') {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  // Paginate users
  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = sortedUsers.slice(startIndex, startIndex + itemsPerPage);

  const handleClearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
  };

  if (error) {
    return (
      <DashboardLayout>
        <div className="p-6 bg-[#18181C] text-white min-h-screen">
          <h1 className="text-4xl font-bold mb-8">Users</h1>
          <ErrorMessage 
            message={`Failed to load users: ${error}`}
            onRetry={() => window.location.reload()}
          />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-6 bg-[#18181C] text-white min-h-screen">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-6">Users</h1>

          {/* Search and Sort Controls */}
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
            {/* Search Input */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#222228] border border-[#3B3B42] rounded-xl px-4 py-3 text-white placeholder-[#9E9E9E] focus:border-[#FF9898] focus:outline-none transition-all duration-300"
              />
              {searchTerm && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#9E9E9E] hover:text-white transition-colors"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-[#222228] border border-[#3B3B42] rounded-xl px-4 py-3 text-white focus:border-[#FF9898] focus:outline-none transition-all duration-300 cursor-pointer"
            >
              <option value="asc">A-Z</option>
              <option value="desc">Z-A</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-[#222228] border border-[#3B3B42] rounded-2xl overflow-hidden">
          {loading ? (
            <div className="p-8">
              <LoadingSpinner size="lg" text="Loading users..." />
            </div>
          ) : sortedUsers.length === 0 ? (
            <EmptyState
              icon={UsersIcon}
              title="No users found"
              message={searchTerm ? 'Try adjusting your search terms' : 'There are no users to display yet.'}
            />
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#3B3B42] bg-[#2D2D33]">
                      <th className="px-6 py-4 text-left font-semibold text-white">Name</th>
                      <th className="px-6 py-4 text-left font-semibold text-white">Email</th>
                      <th className="px-6 py-4 text-left font-semibold text-white">Phone</th>
                      <th className="px-6 py-4 text-left font-semibold text-white">Company</th>
                      <th className="px-6 py-4 text-center font-semibold text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.map((user) => (
                      <tr key={user.id} className="border-b border-[#3B3B42] hover:bg-[#2D2D33] transition-colors duration-200">
                        <td className="px-6 py-4 text-white font-medium">{user.name}</td>
                        <td className="px-6 py-4 text-[#9E9E9E]">{user.email}</td>
                        <td className="px-6 py-4 text-[#9E9E9E]">{user.phone}</td>
                        <td className="px-6 py-4 text-[#9E9E9E]">{user.company.name}</td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-primary rounded-xl hover:opacity-90 transition-all duration-300 text-white font-medium"
                          >
                            <Eye size={16} />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4 p-6">
                {paginatedUsers.map((user) => (
                  <div key={user.id} className="bg-[#2D2D33] rounded-xl p-4 border border-[#3B3B42]">
                    <p className="font-bold text-lg mb-2 text-white">{user.name}</p>
                    <p className="text-sm text-[#9E9E9E] mb-1">📧 {user.email}</p>
                    <p className="text-sm text-[#9E9E9E] mb-1">📞 {user.phone}</p>
                    <p className="text-sm text-[#9E9E9E] mb-4">🏢 {user.company.name}</p>
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="w-full px-4 py-2 bg-gradient-primary rounded-xl hover:opacity-90 transition-all duration-300 text-white font-medium"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Pagination */}
        {!loading && sortedUsers.length > 0 && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[#9E9E9E]">
              Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, sortedUsers.length)} of{' '}
              {sortedUsers.length} users
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-[#222228] border border-[#3B3B42] rounded-xl hover:border-[#FF9898] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-white"
              >
                Previous
              </button>

              {/* Page Numbers */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-4 py-2 rounded-xl transition-all duration-300 ${
                      currentPage === pageNum
                        ? 'bg-gradient-primary text-white font-medium'
                        : 'bg-[#222228] border border-[#3B3B42] hover:border-[#FF9898] text-white'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-[#222228] border border-[#3B3B42] rounded-xl hover:border-[#FF9898] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-white"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <Modal
          isOpen={!!selectedUser}
          onClose={() => setSelectedUser(null)}
          title={selectedUser.name}
          footer={
            <button
              onClick={() => setSelectedUser(null)}
              className="w-full px-4 py-3 bg-gradient-primary rounded-xl hover:opacity-90 transition-all duration-300 font-medium text-white"
            >
              Close
            </button>
          }
        >
          <div className="space-y-4 text-sm text-[#9E9E9E]">
            <div>
              <p className="font-semibold text-white mb-1">Email</p>
              <p>{selectedUser.email}</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Phone</p>
              <p>{selectedUser.phone}</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Website</p>
              <p>{selectedUser.website}</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Company</p>
              <p>{selectedUser.company.name}</p>
              <p className="text-xs mt-1">{selectedUser.company.catchPhrase}</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Address</p>
              <p>
                {selectedUser.address.street}, {selectedUser.address.suite}
              </p>
              <p>
                {selectedUser.address.city}, {selectedUser.address.zipcode}
              </p>
            </div>
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
}
