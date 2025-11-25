import { useAuth } from '../contexts/AuthContext';
import { LogOut, BookOpen, Users, Settings, BarChart } from 'lucide-react';

export default function Dashboard() {
  const { user, profile, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const isAdmin = profile?.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <BookOpen className="text-blue-600" size={32} />
              <h1 className="ml-3 text-xl font-bold text-gray-900">LMS Portal</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{profile?.full_name}</p>
                <p className="text-xs text-gray-500 capitalize">{profile?.role} Account</p>
              </div>

              <button
                onClick={handleSignOut}
                className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut size={18} className="mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Heading */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome back, {profile?.full_name}!
          </h2>
          <p className="text-gray-600 mt-2">
            {isAdmin
              ? 'Manage your courses, students, and system settings.'
              : 'Continue your learning journey.'}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isAdmin ? (
            <>
              {/* Admin Cards */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <Users className="text-blue-600" size={32} />
                  <span className="text-2xl font-bold text-gray-900">245</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Total Students</h3>
                <p className="text-gray-600 text-sm mt-1">Active enrolled users</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="text-green-600" size={32} />
                  <span className="text-2xl font-bold text-gray-900">18</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Courses</h3>
                <p className="text-gray-600 text-sm mt-1">Published courses</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <BarChart className="text-indigo-600" size={32} />
                  <span className="text-2xl font-bold text-gray-900">87%</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Completion Rate</h3>
                <p className="text-gray-600 text-sm mt-1">Average course completion</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <Settings className="text-gray-600" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">System Settings</h3>
                <p className="text-gray-600 text-sm mt-1">Configure platform settings</p>
              </div>
            </>
          ) : (
            <>
              {/* User Cards */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="text-blue-600" size={32} />
                  <span className="text-2xl font-bold text-gray-900">5</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">My Courses</h3>
                <p className="text-gray-600 text-sm mt-1">Currently enrolled</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <BarChart className="text-green-600" size={32} />
                  <span className="text-2xl font-bold text-gray-900">68%</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Progress</h3>
                <p className="text-gray-600 text-sm mt-1">Overall completion</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <Settings className="text-gray-600" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">My Profile</h3>
                <p className="text-gray-600 text-sm mt-1">Update your information</p>
              </div>
            </>
          )}
        </div>

        {/* Account Info */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Account Information
          </h3>

          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium text-blue-900">Email: </span>
              <span className="text-blue-700">{user?.email}</span>
            </p>

            <p>
              <span className="font-medium text-blue-900">Full Name: </span>
              <span className="text-blue-700">{profile?.full_name}</span>
            </p>

            <p>
              <span className="font-medium text-blue-900">Account Type: </span>
              <span className="text-blue-700 capitalize">{profile?.role}</span>
            </p>

            <p>
              <span className="font-medium text-blue-900">User ID: </span>
              <span className="text-blue-700 font-mono text-xs">{user?.id}</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
