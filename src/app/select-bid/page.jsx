"use client";
import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, CheckCircle, XCircle, Eye, 
  Download, Send, RefreshCw, Clock, DollarSign,
  Calendar, Building, MapPin, BarChart3, Users,
  ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown,
  FileText, Shield, Award, Target, ChevronRight
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useRouter } from 'next/navigation';

const BidSelectPage = () => {
  const [bids, setBids] = useState([]);
  const [filteredBids, setFilteredBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [selectedBid, setSelectedBid] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showDetails, setShowDetails] = useState(null);
  const [notification, setNotification] = useState(null);
  const [actionLoading, setActionLoading] = useState({});
  const [stats, setStats] = useState({
    total: 0,
    totalValue: 0,
    avgPrice: 0
  });

  const router = useRouter();

  useEffect(() => {
    fetchDraftBids();
  }, []);

  useEffect(() => {
    filterAndSortBids();
  }, [bids, searchTerm, sortBy]);

  const fetchDraftBids = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/pricing/create?status=draft');
      const result = await response.json();
      
      if (result.success) {
        setBids(result.data || []);
        calculateStats(result.data || []);
      }
    } catch (error) {
      console.error('Error fetching bids:', error);
      showNotification('error', 'Failed to load draft bids');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (bidList) => {
    const total = bidList.length;
    const totalValue = bidList.reduce((sum, bid) => sum + (bid.price || 0), 0);
    const avgPrice = total > 0 ? totalValue / total : 0;
    
    setStats({ total, totalValue, avgPrice });
  };

  const filterAndSortBids = () => {
    let filtered = [...bids];
    
    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(bid => 
        bid.tender_name?.toLowerCase().includes(term) ||
        bid.tender_id?.toLowerCase().includes(term) ||
        bid.bid_id?.toLowerCase().includes(term) ||
        bid.location?.toLowerCase().includes(term)
      );
    }
    
    // Sort
    filtered.sort((a, b) => {
      switch(sortBy) {
        case 'newest':
          return new Date(b.createdAt || b.created_at) - new Date(a.createdAt || a.created_at);
        case 'oldest':
          return new Date(a.createdAt || a.created_at) - new Date(b.createdAt || b.created_at);
        case 'price_high':
          return (b.price || 0) - (a.price || 0);
        case 'price_low':
          return (a.price || 0) - (b.price || 0);
        case 'area_high':
          return (b.total_area || 0) - (a.total_area || 0);
        case 'area_low':
          return (a.total_area || 0) - (b.total_area || 0);
        default:
          return new Date(b.createdAt || b.created_at) - new Date(a.createdAt || a.created_at);
      }
    });
    
    setFilteredBids(filtered);
  };

  const handleApproveBid = async (bidId) => {
    await updateBidStatus(bidId, 'approved');
  };

  const handleRejectBid = async (bidId) => {
    await updateBidStatus(bidId, 'rejected');
  };

  const handleSubmitBid = async (bidId) => {
    await updateBidStatus(bidId, 'submitted');
  };

  const updateBidStatus = async (bidId, newStatus) => {
    setActionLoading(prev => ({ ...prev, [bidId]: true }));
    
    try {
      const response = await fetch('/api/pricing/select', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          bid_id: bidId, 
          status: newStatus,
          action_by: 'manager'
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        // Update local state
        setBids(prev => prev.filter(bid => bid._id !== bidId));
        showNotification('success', `Bid ${newStatus} successfully!`);
        
        // Refresh stats
        const updatedBids = bids.filter(bid => bid._id !== bidId);
        calculateStats(updatedBids);
      } else {
        showNotification('error', result.error || `Failed to ${newStatus} bid`);
      }
    } catch (error) {
      console.error('Error updating bid status:', error);
      showNotification('error', `Failed to update bid: ${error.message}`);
    } finally {
      setActionLoading(prev => ({ ...prev, [bidId]: false }));
    }
  };

  const viewBidDetails = (bid) => {
    setSelectedBid(bid);
    // Or navigate to details page
    // router.push(`/bids/${bid._id}`);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const getCompetitivenessColor = (level) => {
    switch(level?.toLowerCase()) {
      case 'highly competitive': return 'text-emerald-400';
      case 'competitive': return 'text-blue-400';
      case 'moderate': return 'text-yellow-400';
      case 'less competitive': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const BidCard = ({ bid }) => {
    const isLoading = actionLoading[bid._id];
    
    return (
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 hover:border-slate-600/50 transition-all duration-300">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          {/* Left Section - Bid Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                  {bid.tender_name}
                </h3>
                <div className="flex items-center gap-4 text-sm text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Building className="w-4 h-4" />
                    {bid.company || 'Asian Paints'}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {bid.location || 'N/A'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(bid.createdAt || bid.created_at)}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCompetitivenessColor(bid.competitiveness?.level)} bg-opacity-20 ${getCompetitivenessColor(bid.competitiveness?.level).replace('text-', 'bg-')}`}>
                  {bid.competitiveness?.level || 'Moderate'}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-slate-400 text-sm mb-1">Price</div>
                <div className="text-2xl font-black text-white">
                  {formatCurrency(bid.price || 0)}
                </div>
              </div>
              
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-slate-400 text-sm mb-1">Area</div>
                <div className="text-lg font-bold text-white">
                  {bid.total_area?.toLocaleString()} sq.ft
                </div>
                <div className="text-xs text-slate-400">
                  {formatCurrency(bid.price_per_sqft || 0)}/sq.ft
                </div>
              </div>
              
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-slate-400 text-sm mb-1">Products</div>
                <div className="text-lg font-bold text-white">
                  {bid.selected_products?.length || 0}
                </div>
                <div className="text-xs text-slate-400">
                  {bid.project_type || 'Commercial'}
                </div>
              </div>
              
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-slate-400 text-sm mb-1">Bid ID</div>
                <div className="text-sm font-mono text-cyan-300 font-bold">
                  {bid.bid_id}
                </div>
                <div className="text-xs text-slate-400">
                  Tender: {bid.tender_id}
                </div>
              </div>
            </div>
            
            {/* Cost Breakdown */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-slate-300 mb-2">Cost Breakdown</h4>
              <div className="flex items-center gap-2">
                {['materials', 'services', 'tests'].map((type, idx) => {
                  const cost = bid.cost_breakdown?.[type] || 0;
                  const total = bid.cost_breakdown?.direct_cost || 1;
                  const percentage = (cost / total) * 100;
                  
                  const colors = [
                    'bg-emerald-500', 'bg-blue-500', 'bg-purple-500'
                  ];
                  
                  return (
                    <div key={type} className="flex-1">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span className="capitalize">{type}</span>
                        <span>{formatCurrency(cost)}</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2">
                        <div 
                          className={`${colors[idx]} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
          {/* Right Section - Actions */}
          <div className="lg:w-64 flex flex-col gap-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-300 text-sm">Match Score</span>
              <div className="text-right">
                <div className="text-2xl font-black text-white">
                  {bid.competitiveness?.score || 60}%
                </div>
                <div className="text-xs text-slate-400">Win Probability</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <button
                onClick={() => handleApproveBid(bid._id)}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <CheckCircle className="w-4 h-4" />
                )}
                {isLoading ? 'Processing...' : 'Approve Bid'}
              </button>
              
              <button
                onClick={() => handleSubmitBid(bid._id)}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {isLoading ? 'Processing...' : 'Submit to Client'}
              </button>
              
              <button
                onClick={() => handleRejectBid(bid._id)}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <XCircle className="w-4 h-4" />
                )}
                {isLoading ? 'Processing...' : 'Reject Bid'}
              </button>
              
              <button
                onClick={() => viewBidDetails(bid)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-all"
              >
                <Eye className="w-4 h-4" />
                View Details
              </button>
            </div>
            
            <div className="text-xs text-slate-500 text-center mt-2">
              Created by: { "Mishra Enterprises" }
            </div>
          </div>
        </div>
        
        {/* Expandable Details */}
        {showDetails === bid._id && (
          <div className="mt-6 pt-6 border-t border-slate-700/50 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-white mb-3">Selected Products</h4>
                <div className="space-y-2">
                  {bid.selected_products?.map((product, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                      <div>
                        <div className="text-white text-sm font-medium">{product.rfp_product}</div>
                        <div className="text-slate-400 text-xs">{product.sku}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-400 text-sm font-bold">{formatCurrency(product.total_cost)}</div>
                        <div className="text-slate-400 text-xs">Match: {product.match_score}%</div>
                      </div>
                    </div>
                  )) || (
                    <div className="text-slate-500 text-sm italic">No products selected</div>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-white mb-3">Pricing Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Profit Margin</span>
                    <span className="text-white font-bold">{bid.cost_breakdown?.profit_margin || 0}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">B2B Discount</span>
                    <span className="text-white font-bold">{bid.cost_breakdown?.discount_rate || 0}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Direct Cost</span>
                    <span className="text-white font-bold">{formatCurrency(bid.cost_breakdown?.direct_cost || 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Final Price</span>
                    <span className="text-emerald-400 font-bold">{formatCurrency(bid.price || 0)}</span>
                  </div>
                </div>
                
                {bid.notes && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-white mb-2">Notes</h4>
                    <p className="text-slate-300 text-sm">{bid.notes}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* <Navbar /> */}
      <div className="pt-24 min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
        {notification && (
          <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-xl border-2 transform transition-all duration-500 animate-slide-in-right ${notification.type === "success"
              ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-400/50 text-emerald-100"
              : "bg-gradient-to-r from-red-500/20 to-rose-500/20 border-red-400/50 text-red-100"
            }`}>
            <div className="flex items-center gap-3">
              {notification.type === "success" ? <CheckCircle className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              <span className="font-semibold">{notification.message}</span>
            </div>
          </div>
        )}
        
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-violet-400">
                  Bid Selection Dashboard
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Review and manage all draft pricing bids
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <button
                  onClick={fetchDraftBids}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/20 backdrop-blur-xl rounded-2xl border border-blue-500/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-300 text-sm mb-2">Total Draft Bids</div>
                  <div className="text-4xl font-black text-white">{stats.total}</div>
                </div>
                <FileText className="w-12 h-12 text-blue-400 opacity-50" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-emerald-900/30 to-teal-900/20 backdrop-blur-xl rounded-2xl border border-emerald-500/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-300 text-sm mb-2">Total Value</div>
                  <div className="text-4xl font-black text-white">{formatCurrency(stats.totalValue)}</div>
                </div>
                <DollarSign className="w-12 h-12 text-emerald-400 opacity-50" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-violet-900/20 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-300 text-sm mb-2">Average Bid Value</div>
                  <div className="text-4xl font-black text-white">{formatCurrency(stats.avgPrice)}</div>
                </div>
                <BarChart3 className="w-12 h-12 text-purple-400 opacity-50" />
              </div>
            </div>
          </div>
          
          {/* Search and Filters */}
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search by tender name, ID, location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="price_high">Price (High to Low)</option>
                  <option value="price_low">Price (Low to High)</option>
                  <option value="area_high">Area (High to Low)</option>
                  <option value="area_low">Area (Low to High)</option>
                </select>
                
                <button
                  onClick={() => setSearchTerm('')}
                  className="px-4 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
          
          {/* Bids List */}
          <div className="space-y-6">
            {loading ? (
              <div className="text-center py-12">
                <RefreshCw className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
                <div className="text-white text-lg">Loading draft bids...</div>
              </div>
            ) : filteredBids.length === 0 ? (
              <div className="text-center py-12 bg-slate-900/50 rounded-2xl">
                <FileText className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                <h3 className="text-2xl font-black text-white mb-2">No Draft Bids Found</h3>
                <p className="text-slate-400">
                  {searchTerm ? 'Try a different search term' : 'All bids have been processed or no bids are in draft status'}
                </p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-slate-300">
                    Showing <span className="text-white font-bold">{filteredBids.length}</span> of <span className="text-white font-bold">{stats.total}</span> draft bids
                  </div>
                  <div className="text-slate-400 text-sm">
                    Sorted by: {sortBy.replace('_', ' ')}
                  </div>
                </div>
                
                {filteredBids.map((bid) => (
                  <BidCard key={bid._id} bid={bid} />
                ))}
              </>
            )}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.5s ease-out;
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
};

export default BidSelectPage;