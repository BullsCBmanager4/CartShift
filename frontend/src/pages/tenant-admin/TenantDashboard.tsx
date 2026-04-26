
import { Package, ShoppingBag, BarChart2, MessageSquare, LayoutTemplate, Link as LinkIcon, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

const TenantDashboard = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-slate-800 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-800">
          <div className="w-10 h-10 bg-gradient-to-tr from-emerald-400 to-blue-500 rounded-lg mb-3"></div>
          <span className="text-lg font-bold">My Awesome Store</span>
          <p className="text-xs text-slate-400">mystore.cartshift.com</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 font-medium">
            <BarChart2 className="w-5 h-5" /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-slate-50 hover:bg-white/5 transition-colors">
            <ShoppingBag className="w-5 h-5" /> Orders
            <span className="ml-auto bg-emerald-500 text-white text-xs py-0.5 px-2 rounded-full">3</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-slate-50 hover:bg-white/5 transition-colors">
            <Package className="w-5 h-5" /> Products
          </a>
          <div className="pt-4 mt-4 border-t border-slate-800/50">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase mb-2">Channels</p>
            <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors">
              <MessageSquare className="w-5 h-5" /> Telegram Bot
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-slate-50 hover:bg-white/5 transition-colors">
              <LayoutTemplate className="w-5 h-5" /> Web Storefront
            </a>
          </div>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
            <LogOut className="w-5 h-5" /> Exit
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Store Dashboard</h1>
            <p className="text-slate-400">Here's what's happening with your store today.</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <LinkIcon className="w-4 h-4" /> Copy Store Link
          </button>
        </header>

        {/* Telegram Integration Prompt */}
        <div className="glass-card p-6 mb-8 border border-blue-500/30 bg-blue-500/5 flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 text-blue-400">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Connect your Telegram Bot</h3>
            <p className="text-slate-300 text-sm mb-4">Paste your Bot token from BotFather to instantly launch your mini-app.</p>
            <div className="flex gap-2 max-w-md">
              <input type="text" placeholder="123456789:AAH..." className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-400 transition-colors" />
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">Connect</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 min-h-[300px]">
            <h3 className="text-xl font-bold mb-4">Recent Orders</h3>
            <div className="text-center py-10 text-slate-500">No orders yet.</div>
          </div>
          <div className="glass-card p-6 min-h-[300px]">
            <h3 className="text-xl font-bold mb-4">Top Products</h3>
            <div className="text-center py-10 text-slate-500">Add products to see stats.</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TenantDashboard;
