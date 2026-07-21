import { useState, useEffect } from 'react';
import { Auth } from './components/Auth'; // Explicitly matched named import
import JournalDashboard from './components/JournalDashboard'; // <-- 1. IMPORT YOUR NEW COMPONENT

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  // IF NOT LOGGED IN: Show Auth Screen
  if (!user) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  // IF LOGGED IN: Render the Journal Dashboard!
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      {/* Top Bar with User Info & Logout Button */}
      <header className="max-w-5xl mx-auto flex justify-between items-center pb-6 border-b border-slate-800 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🕸️</span>
          <h1 className="text-xl font-bold tracking-tight text-white">Arachne</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">
            Welcome, <strong className="text-emerald-400">@{user.username}</strong>
          </span>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white rounded-lg text-xs font-medium transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      {/* 2. RENDER THE DASHBOARD HERE */}
      <main className="max-w-5xl mx-auto">
        <JournalDashboard />
      </main>
    </div>
  );
}