
import { Users, Activity, Settings, DollarSign, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

const SuperAdminDashboard = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-slate-800 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-800">
          <span className="text-xl font-bold text-emerald-400">CartShift Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-emerald-500/10 text-emerald-400 font-medium">
            <Activity className="w-5 h-5" /> Overview
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-50 hover:bg-white/5 transition-colors">
            <Users className="w-5 h-5" /> Tenants
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-50 hover:bg-white/5 transition-colors">
            <DollarSign className="w-5 h-5" /> Subscriptions
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-50 hover:bg-white/5 transition-colors">
            <Settings className="w-5 h-5" /> Settings
          </a>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
            <LogOut className="w-5 h-5" /> Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Platform Overview</h1>
          <p className="text-slate-400">Welcome back, Super Admin</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Stat Cards */}
          <div className="glass-card p-6">
            <div className="text-slate-400 mb-2">Total Tenants</div>
            <div className="text-4xl font-bold text-white">1,248</div>
            <div className="text-emerald-400 text-sm mt-2">+12% this month</div>
          </div>
          <div className="glass-card p-6">
            <div className="text-slate-400 mb-2">Active Subscriptions</div>
            <div className="text-4xl font-bold text-white">892</div>
            <div className="text-emerald-400 text-sm mt-2">+5% this month</div>
          </div>
          <div className="glass-card p-6">
            <div className="text-slate-400 mb-2">MRR</div>
            <div className="text-4xl font-bold text-emerald-400">$24,500</div>
            <div className="text-emerald-400 text-sm mt-2">+18% this month</div>
          </div>
        </div>

        <div className="glass-card p-6 h-96 flex items-center justify-center">
          <p className="text-slate-500">Analytics Chart Placeholder</p>
        </div>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
