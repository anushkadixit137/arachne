import { useState, useEffect } from 'react';
import { Auth } from './components/Auth'; // Explicitly matched named import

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

  if (!user) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl text-center space-y-4">
        <div className="text-5xl">🕸️</div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Welcome to Arachne</h1>
        <p className="text-slate-400">
          Logged in successfully as <span className="text-emerald-400 font-medium">@{user.username}</span>
        </p>
        <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800 text-xs text-left font-mono text-slate-500">
          Email: {user.email}
        </div>
        <button
          onClick={handleLogout}
          className="mt-4 px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white rounded-lg text-sm font-medium transition-all w-full"
        >
          Logout Session
        </button>
      </div>
    </div>
  );
}