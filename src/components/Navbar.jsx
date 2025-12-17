"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { 
  Home, BarChart3, FileText, Cpu, DollarSign, 
  CheckCircle, Mail, ChevronRight, Sparkles, 
  Award, Menu, X, Building
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Set active link based on current path
    setActiveLink(window.location.pathname);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home", icon: Home, color: "text-blue-500" },
    { href: "/dashboard", label: "Dashboard", icon: BarChart3, color: "text-purple-500" },
    { href: "/view-tender", label: "View Tender", icon: FileText, color: "text-emerald-500" },
    { href: "/technical-agent", label: "Technical", icon: Cpu, color: "text-cyan-500" },
    { href: "/pricing", label: "Pricing", icon: DollarSign, color: "text-amber-500" },
    { href: "/select-bid", label: "Bid Select", icon: CheckCircle, color: "text-green-500" },
    { href: "/contact", label: "Contact", icon: Mail, color: "text-rose-500" },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-gradient-to-r from-slate-900/98 via-slate-800/98 to-slate-900/98 backdrop-blur-xl shadow-xl border-b border-slate-700/30 py-2" 
          : "bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-3"
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo - Left */}
            <Link 
              href="/" 
              className="flex items-center gap-3 group shrink-0"
              onClick={() => setActiveLink("/")}
            >
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-blue-500/20">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <h1 className="text-xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    BidMatrix
                  </h1>
                  <Sparkles className="w-4 h-4 text-yellow-400 animate-spin-slow" />
                </div>
                <p className="text-xs text-slate-400 font-medium">AI Bidding</p>
              </div>
            </Link>

            {/* Desktop Menu - Center */}
            <div className="hidden lg:flex items-center justify-center flex-1 max-w-3xl mx-8">
              <ul className="flex items-center gap-1">
                {navItems.map((item) => {
                  const isActive = activeLink === item.href;
                  return (
                    <li key={item.href} className="relative">
                      <Link 
                        href={item.href}
                        onClick={() => setActiveLink(item.href)}
                        className={`flex items-center gap-2 px-3 py-2.5 mx-0.5 rounded-lg transition-all duration-300 ${
                          isActive 
                            ? `text-white bg-gradient-to-r ${item.color.replace('text-', 'from-')}/20 ${item.color.replace('text-', 'to-')}/10 border ${item.color.replace('text-', 'border-')}/30`
                            : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                        }`}
                      >
                        <item.icon className={`w-4 h-4 ${isActive ? item.color : "text-slate-400"}`} />
                        <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                        
                        {/* Active Indicator */}
                        {isActive && (
                          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Side - User/Company Info */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-3 px-3 py-2 bg-gradient-to-r from-slate-800/50 to-slate-700/30 rounded-lg border border-slate-700/30">
                <div className="relative">
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-400 rounded-full flex items-center justify-center">
                    <Building className="w-4 h-4 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border border-slate-900"></div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Asian Paints</div>
                  <div className="text-xs text-emerald-400 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
                    Connected
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center bg-gradient-to-r from-slate-800 to-slate-700 rounded-lg hover:scale-105 transition-transform"
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
              
              {/* Notification Badge */}
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center border border-slate-900">
                <span className="text-[10px] font-bold text-white">3</span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-40 pt-16">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          
          <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-slate-900 to-slate-800 border-b border-slate-700/50 shadow-2xl">
            <div className="container mx-auto px-4 py-6">
              {/* Mobile User Info */}
              <div className="mb-6 p-4 bg-gradient-to-r from-slate-800/50 to-slate-700/30 rounded-xl border border-slate-700/30">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Award className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full animate-pulse"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">BidMatrix AI</h3>
                    <p className="text-sm text-slate-400">Intelligent Bidding Platform</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/20 rounded-full">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                        <span className="text-xs text-emerald-400 font-medium">Connected</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Mobile Menu Items */}
              <ul className="space-y-2">
                {navItems.map((item) => {
                  const isActive = activeLink === item.href;
                  return (
                    <li key={item.href}>
                      <Link 
                        href={item.href}
                        onClick={() => {
                          setActiveLink(item.href);
                          setOpen(false);
                        }}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                          isActive 
                            ? `bg-gradient-to-r ${item.color.replace('text-', 'from-')}/20 ${item.color.replace('text-', 'to-')}/10 border ${item.color.replace('text-', 'border-')}/30`
                            : "hover:bg-slate-800/50"
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${item.color} ${isActive ? 'bg-opacity-30' : 'bg-opacity-20'}`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <span className={`font-medium ${isActive ? 'text-white' : 'text-slate-300'}`}>
                          {item.label}
                        </span>
                        {isActive && (
                          <div className="ml-auto w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              
              {/* Mobile Stats */}
              <div className="mt-8 p-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl border border-blue-500/20">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="text-sm text-slate-400">Active</div>
                    <div className="text-xl font-bold text-white">12</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-slate-400">Pending</div>
                    <div className="text-xl font-bold text-amber-400">7</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-slate-400">Win Rate</div>
                    <div className="text-xl font-bold text-emerald-400">78%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Styles */}
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .container {
          padding-left: 1rem;
          padding-right: 1rem;
        }
        @media (min-width: 640px) {
          .container {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
        }
        @media (min-width: 1024px) {
          .container {
            padding-left: 2rem;
            padding-right: 2rem;
          }
        }
      `}</style>
    </>
  );
}