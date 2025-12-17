"use client";
import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Zap, Shield, TrendingUp, Users, 
  BarChart3, Clock, Award, CheckCircle, Rocket,
  Building, FileText, DollarSign, Cpu, Target,
  Sparkles, Star, Globe, Database, Lock,
  ChevronRight, Play, Calendar, ChartBar
} from "lucide-react";
import Link from "next/link";

const HomePage = () => {
  const [stats, setStats] = useState({
    bidsWon: 0,
    activeTenders: 0,
    successRate: 0,
    avgResponseTime: 0
  });

  useEffect(() => {
    // Simulate counting animation
    const interval = setInterval(() => {
      setStats(prev => ({
        bidsWon: prev.bidsWon < 1247 ? prev.bidsWon + 13 : 1247,
        activeTenders: prev.activeTenders < 89 ? prev.activeTenders + 4 : 89,
        successRate: prev.successRate < 78 ? prev.successRate + 2 : 78,
        avgResponseTime: prev.avgResponseTime < 48 ? prev.avgResponseTime + 1.6 : 48
      }));
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Cpu,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms analyze tender requirements and suggest optimal bidding strategies.",
      color: "from-blue-500 to-cyan-500",
      stats: "98% Accuracy"
    },
    {
      icon: DollarSign,
      title: "Smart Pricing Engine",
      description: "Real-time market analysis and competitive pricing recommendations for maximum win probability.",
      color: "from-emerald-500 to-teal-500",
      stats: "27% Cost Reduction"
    },
    {
      icon: Shield,
      title: "Compliance Checker",
      description: "Automated compliance verification with industry standards and regulatory requirements.",
      color: "from-purple-500 to-violet-500",
      stats: "100% Compliant"
    },
    {
      icon: TrendingUp,
      title: "Win Prediction",
      description: "Predict bid success probability with historical data and competitor analysis.",
      color: "from-amber-500 to-orange-500",
      stats: "95% Prediction Rate"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Tender Analysis",
      description: "Upload tender documents for AI analysis",
      icon: FileText,
      color: "border-blue-500/30 bg-blue-500/10"
    },
    {
      number: "02",
      title: "Technical Matching",
      description: "Match requirements with your product catalog",
      icon: Cpu,
      color: "border-purple-500/30 bg-purple-500/10"
    },
    {
      number: "03",
      title: "Pricing Strategy",
      description: "Generate competitive pricing with profit margins",
      icon: DollarSign,
      color: "border-emerald-500/30 bg-emerald-500/10"
    },
    {
      number: "04",
      title: "Bid Submission",
      description: "Submit complete bid package automatically",
      icon: CheckCircle,
      color: "border-amber-500/30 bg-amber-500/10"
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Head of Procurement",
      company: "Asian Paints",
      content: "BidMatrix increased our win rate by 40% and reduced bid preparation time by 70%.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Bid Manager",
      company: "Berger Paints",
      content: "The AI recommendations are incredibly accurate. We've secured 3 major contracts in 2 months.",
      rating: 5
    },
    {
      name: "Amit Patel",
      role: "Operations Director",
      company: "Nerolac",
      content: "Game-changer for our bidding process. The pricing optimization alone saved us ₹2.8Cr.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-blue-300">AI-Powered Bidding Platform</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-black leading-tight">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Win More Bids
                </span>
                <br />
                <span className="text-white">with Intelligent</span>
                <br />
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  AI Automation
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 max-w-2xl">
                Transform your bidding process with our AI-powered platform that analyzes, optimizes, 
                and submits winning bids 10x faster with 40% higher success rates.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/dashboard"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
                <button className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-800/50 border border-slate-700 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all duration-300">
                  <Play className="w-5 h-5 text-blue-400" />
                  Watch Demo
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-1">
                    {stats.bidsWon.toLocaleString()}+
                  </div>
                  <div className="text-sm text-slate-400">Bids Won</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-1">
                    {stats.activeTenders}
                  </div>
                  <div className="text-sm text-slate-400">Active Tenders</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-1">
                    {stats.successRate}%
                  </div>
                  <div className="text-sm text-slate-400">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-1">
                    {stats.avgResponseTime}hrs
                  </div>
                  <div className="text-sm text-slate-400">Avg Response</div>
                </div>
              </div>
            </div>
            
            {/* Right - Hero Visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-xl">
                {/* Dashboard Preview */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-lg font-bold text-white">Bid Dashboard</div>
                        <div className="text-sm text-slate-400">Real-time Analytics</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-emerald-400 font-bold">+12.5%</div>
                      <div className="text-sm text-slate-400">This Month</div>
                    </div>
                  </div>
                  
                  {/* Chart Placeholder */}
                  <div className="h-40 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-indigo-900/20 rounded-xl border border-slate-700/50 flex items-center justify-center">
                    <div className="flex items-end gap-2">
                      {[40, 60, 80, 65, 90, 75, 95].map((height, i) => (
                        <div 
                          key={i}
                          className="w-8 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-slate-800/50 rounded-xl p-4">
                      <div className="text-2xl font-black text-white">87%</div>
                      <div className="text-xs text-slate-400">Win Probability</div>
                    </div>
                    <div className="bg-slate-800/50 rounded-xl p-4">
                      <div className="text-2xl font-black text-white">₹24.5Cr</div>
                      <div className="text-xs text-slate-400">Pipeline Value</div>
                    </div>
                    <div className="bg-slate-800/50 rounded-xl p-4">
                      <div className="text-2xl font-black text-white">15</div>
                      <div className="text-xs text-slate-400">Active Bids</div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl border border-emerald-500/30 backdrop-blur-xl flex items-center justify-center">
                  <Rocket className="w-10 h-10 text-emerald-400" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl border border-amber-500/30 backdrop-blur-xl flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-amber-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Everything you need to transform your bidding process and win more contracts
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="group bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600/50 hover:scale-[1.02] transition-all duration-300 backdrop-blur-xl"
                >
                  <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 mb-4">{feature.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {feature.stats}
                    </span>
                    <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              How <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">BidMatrix</span> Works
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Four simple steps from tender discovery to winning bid submission
            </p>
          </div>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-emerald-500/30 transform -translate-y-1/2"></div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative">
                    <div className={`relative border ${step.color} rounded-2xl p-6 backdrop-blur-xl bg-slate-900/30`}>
                      <div className="absolute -top-4 -left-4 w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-sm font-black text-white">{step.number}</span>
                      </div>
                      <div className="mb-6">
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-slate-400">{step.description}</p>
                    </div>
                    
                    {/* Step Indicator */}
                    <div className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-slate-950"></div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/view-tender"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-700 text-white rounded-xl font-bold text-lg hover:bg-slate-800/80 transition-all duration-300"
            >
              Start Your First Bid
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Trusted by <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">Industry Leaders</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              See what top paint manufacturing companies say about BidMatrix
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-xl hover:border-slate-600/50 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-slate-400">{testimonial.role}</div>
                    <div className="text-sm text-blue-400 font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-indigo-900/30 border border-blue-500/30 rounded-3xl p-12 text-center backdrop-blur-xl overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                Ready to Transform Your<br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Bidding Process?
                </span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10">
                Join 500+ companies using BidMatrix to win more bids, save time, and increase profitability.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/dashboard"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                >
                  Start Free Trial
                  <Rocket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </Link>
                <Link 
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-800/50 border border-slate-700 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all duration-300"
                >
                  Schedule Demo
                  <Calendar className="w-5 h-5 text-blue-400" />
                </Link>
              </div>
              
              <div className="mt-8 text-sm text-slate-400">
                No credit card required • 14-day free trial • Cancel anytime
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  BidMatrix
                </h3>
                <p className="text-sm text-slate-500">AI Bidding Platform</p>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-slate-400 mb-2">
                © 2024 BidMatrix AI. All rights reserved.
              </p>
              <p className="text-sm text-slate-500">
                Transforming the future of procurement and bidding
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;