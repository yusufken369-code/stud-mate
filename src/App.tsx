import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LoginView } from './views/LoginView';
import { OverviewView } from './views/OverviewView';
import { UsersView } from './views/UsersView';
import { SubjectsView } from './views/SubjectsView';
import { ActivityView } from './views/ActivityView';
import { AddSubjectModal } from './components/AddSubjectModal';
import { UserDetailModal } from './components/UserDetailModal';
import { DashboardStats, User, AdminSubject, ActivityLog } from './types';
import { getDashboardStats, getUsersList, getAdminSubjects, getActivityLogs } from './services/api';

const AdminDashboardApp: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'subjects' | 'activity'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [subjects, setSubjects] = useState<AdminSubject[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);

  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [loadingData, setLoadingData] = useState(false);

  const refreshAllData = async (showLoading = false) => {
    if (!user) return;
    if (showLoading) setLoadingData(true);
    try {
      const [sData, uData, subData, actData] = await Promise.all([
        getDashboardStats().catch(() => null),
        getUsersList().catch(() => []),
        getAdminSubjects().catch(() => []),
        getActivityLogs().catch(() => []),
      ]);
      if (sData) setStats(sData);
      setUsers(uData);
      setSubjects(subData);
      setActivities(actData);
    } catch (e) {
      console.error("Data refresh failed", e);
    } finally {
      if (showLoading) setLoadingData(false);
    }
  };

  useEffect(() => {
    if (user) {
      refreshAllData(true);
      const interval = setInterval(() => {
        refreshAllData(false);
      }, 4000); // Live poll every 4 seconds

      return () => clearInterval(interval);
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-semibold text-slate-300">Yuklanmoqda...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginView />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-white flex flex-col font-['Plus_Jakarta_Sans'] transition-colors duration-300">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="flex flex-1">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          userCount={users.length}
          subjectCount={subjects.length}
        />

        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {activeTab === 'overview' && (
            <OverviewView
              stats={stats}
              activities={activities}
              onOpenAddSubject={() => setIsAddSubjectOpen(true)}
              onSelectUser={(u) => setSelectedUser(u)}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'users' && (
            <UsersView
              users={users}
              onSelectUser={(u) => setSelectedUser(u)}
              onRefresh={refreshAllData}
            />
          )}

          {activeTab === 'subjects' && (
            <SubjectsView
              subjects={subjects}
              onOpenAddSubject={() => setIsAddSubjectOpen(true)}
              onRefresh={refreshAllData}
            />
          )}

          {activeTab === 'activity' && (
            <ActivityView activities={activities} />
          )}
        </main>
      </div>

      <AddSubjectModal
        isOpen={isAddSubjectOpen}
        onClose={() => setIsAddSubjectOpen(false)}
        onSuccess={refreshAllData}
      />

      <UserDetailModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
        onRefresh={refreshAllData}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AdminDashboardApp />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
