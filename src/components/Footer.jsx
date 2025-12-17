"use client";
import React from 'react';
import Link from 'next/link';
import {
  Award, Mail, Phone, MapPin, Globe,
  Facebook, Twitter, Linkedin, Instagram,
  Github, Send, ArrowRight, Shield,
  FileText, Users, HelpCircle, Building,
  Zap, TrendingUp, Lock, Sparkles
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: "Dashboard", href: "/dashboard" },
      { name: "View Tenders", href: "/view-tender" },
      { name: "Technical Agent", href: "/technical-agent" },
      { name: "Pricing Agent", href: "/pricing-agent" },
      { name: "Bid Selection", href: "/bid-select" },
      { name: "Analytics", href: "/analytics" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Press", href: "/press" },
      { name: "Blog", href: "/blog" },
      { name: "Case Studies", href: "/case-studies" },
      { name: "Partners", href: "/partners" },
    ],
    resources: [
      { name: "Documentation", href: "/docs" },
      { name: "API Reference", href: "/api" },
      { name: "Help Center", href: "/help" },
      { name: "Community", href: "/community" },
      { name: "Tutorials", href: "/tutorials" },
      { name: "Webinars", href: "/webinars" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "GDPR Compliance", href: "/gdpr" },
      { name: "Security", href: "/security" },
      { name: "Trust Center", href: "/trust" },
    ],
  };

  const features = [
    { icon: Zap, text: "AI-Powered Analysis", color: "text-blue-400" },
    { icon: Shield, text: "Enterprise Security", color: "text-emerald-400" },
    { icon: TrendingUp, text: "Real-time Analytics", color: "text-purple-400" },
    { icon: Lock, text: "Data Protection", color: "text-amber-400" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/bidmatrix", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/bidmatrix", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/company/bidmatrix", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com/bidmatrix", label: "Instagram" },
    { icon: Github, href: "https://github.com/bidmatrix", label: "GitHub" },
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800/50">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Top Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-blue-500/20">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h2 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  BidMatrix
                </h2>
                <p className="text-lg text-slate-400">Intelligent Bidding Platform</p>
              </div>
            </Link>
            
            <p className="text-slate-300 text-lg max-w-xl">
              Transforming procurement and bidding processes with cutting-edge AI technology. 
              Helping businesses win more contracts with intelligent automation and data-driven insights.
            </p>
            
            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${feature.color.replace('text-', 'bg-')}/10`}>
                      <Icon className={`w-4 h-4 ${feature.color}`} />
                    </div>
                    <span className="text-sm text-slate-300">{feature.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Newsletter Section */}
          <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg">
                <Send className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Stay Updated</h3>
            </div>
            <p className="text-slate-400 mb-6">
              Subscribe to our newsletter for the latest updates, product announcements, and bidding insights.
            </p>
            <form className="space-y-4">
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-slate-500">
                By subscribing, you agree to our Privacy Policy and consent to receive updates.
              </p>
            </form>
          </div>
        </div>
        
        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          {/* Platform Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-400" />
              Platform
            </h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center gap-2"
                  >
                    <ArrowRight className="w-3 h-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Building className="w-5 h-5 text-purple-400" />
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center gap-2"
                  >
                    <ArrowRight className="w-3 h-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Resources Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-400" />
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center gap-2"
                  >
                    <ArrowRight className="w-3 h-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-400" />
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center gap-2"
                  >
                    <ArrowRight className="w-3 h-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-cyan-400" />
              Contact
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Email</div>
                  <a href="mailto:hello@bidmatrix.ai" className="text-white hover:text-blue-400 transition-colors">
                    hello@bidmatrix.ai
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <Phone className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Phone</div>
                  <a href="tel:+9118001234567" className="text-white hover:text-emerald-400 transition-colors">
                    +91 1800-123-4567
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 rounded-lg">
                  <MapPin className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Office</div>
                  <div className="text-white">Bangalore, India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Social & Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-slate-400">Follow us:</span>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-400 hover:text-white hover:border-slate-600 hover:scale-110 transition-all duration-300"
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
            
            {/* Language & Region */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-slate-400" />
                <select className="bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-slate-300 text-sm focus:outline-none focus:border-blue-500">
                  <option value="en">English</option>
                  <option value="hi">हिन्दी</option>
                  <option value="ta">தமிழ்</option>
                  <option value="te">తెలుగు</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-slate-400" />
                <span className="text-slate-300 text-sm">India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Lock className="w-4 h-4" />
              <span>Enterprise-grade security & compliance</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>ISO 27001 Certified</span>
              </div>
              <div>•</div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>GDPR Compliant</span>
              </div>
              <div>•</div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-400" />
                <span>99.9% Uptime</span>
              </div>
            </div>
            
            <div className="text-slate-500 text-sm">
              © {currentYear} BidMatrix AI. All rights reserved.
            </div>
          </div>
        </div>
      </div>
      
      {/* Support Float Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button className="group flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300">
          <HelpCircle className="w-5 h-5" />
          <span className="hidden sm:inline">Need Help?</span>
          <span className="inline sm:hidden">Help</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;