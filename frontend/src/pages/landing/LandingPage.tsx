import { ShoppingCart, Smartphone, Globe, ChevronRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50 overflow-hidden relative">
      {/* Background glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <nav className="glass fixed w-full z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-8 h-8 text-emerald-400" />
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-200">
            CartShift
          </span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a>
        </div>
        <div className="flex gap-4">
          <Link to="/admin" className="px-4 py-2 text-sm font-semibold hover:text-emerald-400 transition-colors">
            Login
          </Link>
          <button className="btn-primary text-sm">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-float">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium text-emerald-100">Now with Telegram Mini App support</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          Launch your online store <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-500">
            Everywhere at Once
          </span>
        </h1>
        
        <p className="text-xl text-slate-400 mb-10 max-w-2xl font-light">
          CartShift is the ultimate e-commerce constructor. Build your store once, and sell seamlessly on the Web and inside Telegram as a native WebApp.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button className="btn-primary text-lg flex items-center justify-center gap-2 group">
            Start Free Trial
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-3 rounded-lg glass font-semibold hover:bg-white/10 transition-colors">
            View Demo
          </button>
        </div>
      </section>

      {/* Features Showcase */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Omnichannel made simple</h2>
          <p className="text-slate-400">Manage one catalog. Sell across multiple platforms instantly.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Globe, title: "Web Storefront", desc: "Lightning fast, SEO optimized web stores on your custom domain." },
            { icon: Smartphone, title: "Telegram WebApp", desc: "Native shopping experience right inside your customer's favorite messenger." },
            { icon: Zap, title: "Instant Sync", desc: "Change a price or product, and it updates everywhere in milliseconds." }
          ].map((feature, i) => (
            <div key={i} className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing placeholder */}
      <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-slate-800">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, transparent pricing</h2>
          <p className="text-slate-400">Start for free, upgrade when you need more power.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {['Basic', 'Pro', 'Enterprise'].map((plan, i) => (
            <div key={plan} className={`glass-card p-8 flex flex-col ${i === 1 ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.15)] relative' : ''}`}>
              {i === 1 && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
              <h3 className="text-2xl font-bold mb-2">{plan}</h3>
              <div className="text-4xl font-extrabold mb-6">${i === 0 ? '0' : i === 1 ? '29' : '99'}<span className="text-lg text-slate-500 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex gap-2 text-slate-300"><ChevronRight className="text-emerald-400 w-5 h-5"/> Up to {i === 0 ? '50' : i === 1 ? '1000' : 'Unlimited'} products</li>
                <li className="flex gap-2 text-slate-300"><ChevronRight className="text-emerald-400 w-5 h-5"/> Web & Telegram Store</li>
                {i > 0 && <li className="flex gap-2 text-slate-300"><ChevronRight className="text-emerald-400 w-5 h-5"/> Advanced Analytics</li>}
              </ul>
              <button className={`w-full py-3 rounded-lg font-bold transition-all ${i === 1 ? 'btn-primary' : 'bg-slate-800 hover:bg-slate-700'}`}>
                Choose {plan}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
