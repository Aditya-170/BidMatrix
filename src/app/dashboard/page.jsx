"use client";
import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Filter, Download, RefreshCw, Eye, Edit,
  CheckCircle, XCircle, Clock, AlertCircle, TrendingUp,
  BarChart3, DollarSign, Users, Package, Calendar,
  ChevronUp, ChevronDown, ChevronRight, MoreVertical,
  FileText, Shield, Award, Target, Home, Building,
  MapPin, Tag, Star, TrendingDown, BarChart2,
  Grid, List, DownloadCloud, Send, Printer,
  Copy, Archive, Trash2, Share2, Mail, Calculator
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useRouter } from 'next/navigation';

const DashboardPage = () => {
  const [bids, setBids] = useState([]);
  const [filteredBids, setFilteredBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    totalValue: 0,
    draft: 0,
    submitted: 0,
    approved: 0,
    rejected: 0,
    won: 0,
    lost: 0,
    avgPrice: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'desc' });
  const [selectedBids, setSelectedBids] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card'
  const [notification, setNotification] = useState(null);
  const [exportLoading, setExportLoading] = useState(false);

  const router = useRouter();

  const statusOptions = [
    { value: 'all', label: 'All Status', color: 'bg-slate-500', icon: Grid },
    { value: 'draft', label: 'Draft', color: 'bg-slate-400', icon: FileText },
    { value: 'calculated', label: 'Calculated', color: 'bg-blue-500', icon: Calculator },
    { value: 'submitted', label: 'Submitted', color: 'bg-yellow-500', icon: Send },
    { value: 'approved', label: 'Approved', color: 'bg-emerald-500', icon: CheckCircle },
    { value: 'rejected', label: 'Rejected', color: 'bg-red-500', icon: XCircle },
    { value: 'won', label: 'Won', color: 'bg-purple-500', icon: Award },
    { value: 'lost', label: 'Lost', color: 'bg-rose-500', icon: TrendingDown },
  ];

  useEffect(() => {
    fetchAllBids();
  }, []);

  useEffect(() => {
    filterAndSortBids();
  }, [bids, searchTerm, statusFilter, dateRange, sortConfig]);

  const fetchAllBids = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/pricing/create?limit=1000');
      const result = await response.json();
      
      if (result.success) {
        setBids(result.data || []);
        calculateStats(result.data || []);
      }
    } catch (error) {
      console.error('Error fetching bids:', error);
      showNotification('error', 'Failed to load bids');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (bidList) => {
    const total = bidList.length;
    const totalValue = bidList.reduce((sum, bid) => sum + (bid.price || 0), 0);
    const avgPrice = total > 0 ? totalValue / total : 0;
    
    const statusCounts = {
      draft: 0,
      calculated: 0,
      submitted: 0,
      approved: 0,
      rejected: 0,
      won: 0,
      lost: 0
    };
    
    bidList.forEach(bid => {
      const status = bid.status || 'draft';
      if (statusCounts[status] !== undefined) {
        statusCounts[status]++;
      }
    });
    
    setStats({
      total,
      totalValue,
      avgPrice,
      ...statusCounts
    });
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
        bid.location?.toLowerCase().includes(term) ||
        bid.project_type?.toLowerCase().includes(term)
      );
    }
    
    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(bid => bid.status === statusFilter);
    }
    
    // Date range filter
    if (dateRange !== 'all') {
      const now = new Date();
      let cutoffDate = new Date();
      
      switch(dateRange) {
        case 'today':
          cutoffDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          cutoffDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          cutoffDate.setMonth(now.getMonth() - 1);
          break;
        case 'quarter':
          cutoffDate.setMonth(now.getMonth() - 3);
          break;
      }
      
      filtered = filtered.filter(bid => {
        const bidDate = new Date(bid.createdAt || bid.created_at || now);
        return bidDate >= cutoffDate;
      });
    }
    
    // Sorting
    filtered.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      
      // Handle nested values
      if (sortConfig.key === 'competitiveness_score') {
        aVal = a.competitiveness?.score || 0;
        bVal = b.competitiveness?.score || 0;
      }
      
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    
    setFilteredBids(filtered);
  };

  const handleSort = (key) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectBid = (bidId) => {
    setSelectedBids(prev => 
      prev.includes(bidId) 
        ? prev.filter(id => id !== bidId)
        : [...prev, bidId]
    );
  };

  const handleSelectAll = () => {
    if (selectedBids.length === currentBids.length) {
      setSelectedBids([]);
    } else {
      setSelectedBids(currentBids.map(bid => bid._id));
    }
  };

  const handleExport = async () => {
    setExportLoading(true);
    try {
      const dataToExport = selectedBids.length > 0 
        ? filteredBids.filter(bid => selectedBids.includes(bid._id))
        : filteredBids;
      
      const csv = convertToCSV(dataToExport);
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bids_export_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      showNotification('success', `Exported ${dataToExport.length} bids successfully`);
    } catch (error) {
      console.error('Export error:', error);
      showNotification('error', 'Failed to export bids');
    } finally {
      setExportLoading(false);
    }
  };

  const convertToCSV = (data) => {
    const headers = ['Bid ID', 'Tender Name', 'Tender ID', 'Price', 'Status', 'Location', 'Project Type', 'Area (sq.ft)', 'Created Date', 'Competitiveness Score'];
    
    const rows = data.map(bid => [
      bid.bid_id,
      `"${bid.tender_name}"`,
      bid.tender_id,
      bid.price,
      bid.status,
      bid.location,
      bid.project_type,
      bid.total_area,
      new Date(bid.createdAt || bid.created_at).toLocaleDateString(),
      bid.competitiveness?.score || 0
    ]);
    
    return [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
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

  const getStatusBadge = (status) => {
    const option = statusOptions.find(opt => opt.value === status) || statusOptions[0];
    const Icon = option.icon;
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${option.color} text-white`}>
        <Icon className="w-3 h-3" />
        {option.label}
      </span>
    );
  };

  const getCompetitivenessColor = (score) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-400/10';
    if (score >= 60) return 'text-yellow-400 bg-yellow-400/10';
    return 'text-red-400 bg-red-400/10';
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBids = filteredBids.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBids.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const BidTable = () => (
    <div className="overflow-x-auto rounded-xl border border-slate-700/50">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-800/80 border-b border-slate-700/50">
            <th className="py-4 px-6 text-left">
              <input
                type="checkbox"
                checked={selectedBids.length === currentBids.length && currentBids.length > 0}
                onChange={handleSelectAll}
                className="rounded border-slate-600 bg-slate-700 text-purple-500 focus:ring-purple-500"
              />
            </th>
            <th 
              className="py-4 px-6 text-left text-sm font-semibold text-slate-300 cursor-pointer hover:text-white"
              onClick={() => handleSort('bid_id')}
            >
              <div className="flex items-center gap-2">
                Bid ID
                {sortConfig.key === 'bid_id' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </th>
            <th 
              className="py-4 px-6 text-left text-sm font-semibold text-slate-300 cursor-pointer hover:text-white"
              onClick={() => handleSort('tender_name')}
            >
              <div className="flex items-center gap-2">
                Tender Name
                {sortConfig.key === 'tender_name' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </th>
            <th 
              className="py-4 px-6 text-left text-sm font-semibold text-slate-300 cursor-pointer hover:text-white"
              onClick={() => handleSort('price')}
            >
              <div className="flex items-center gap-2">
                Price
                {sortConfig.key === 'price' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </th>
            <th 
              className="py-4 px-6 text-left text-sm font-semibold text-slate-300 cursor-pointer hover:text-white"
              onClick={() => handleSort('status')}
            >
              <div className="flex items-center gap-2">
                Status
                {sortConfig.key === 'status' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </th>
            <th className="py-4 px-6 text-left text-sm font-semibold text-slate-300">
              Location
            </th>
            <th className="py-4 px-6 text-left text-sm font-semibold text-slate-300">
              Created
            </th>
            <th 
              className="py-4 px-6 text-left text-sm font-semibold text-slate-300 cursor-pointer hover:text-white"
              onClick={() => handleSort('competitiveness_score')}
            >
              <div className="flex items-center gap-2">
                Score
                {sortConfig.key === 'competitiveness_score' && (
                  sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </th>
            <th className="py-4 px-6 text-left text-sm font-semibold text-slate-300">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/30">
          {currentBids.map((bid) => (
            <tr 
              key={bid._id} 
              className="hover:bg-slate-800/30 transition-colors duration-150"
            >
              <td className="py-4 px-6">
                <input
                  type="checkbox"
                  checked={selectedBids.includes(bid._id)}
                  onChange={() => handleSelectBid(bid._id)}
                  className="rounded border-slate-600 bg-slate-700 text-purple-500 focus:ring-purple-500"
                />
              </td>
              <td className="py-4 px-6">
                <div className="flex flex-col">
                  <div className="font-mono text-sm text-cyan-300 font-bold">{bid.bid_id}</div>
                  <div className="text-xs text-slate-500">{bid.tender_id}</div>
                </div>
              </td>
              <td className="py-4 px-6">
                <div className="max-w-xs">
                  <div className="text-white font-medium truncate">{bid.tender_name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs px-2 py-0.5 bg-slate-800 rounded">{bid.project_type || 'N/A'}</span>
                    <span className="text-xs text-slate-500">{bid.total_area?.toLocaleString()} sq.ft</span>
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <div className="flex flex-col">
                  <div className="text-lg font-bold text-white">{formatCurrency(bid.price || 0)}</div>
                  <div className="text-xs text-slate-500">
                    {formatCurrency(bid.price_per_sqft || 0)}/sq.ft
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                {getStatusBadge(bid.status || 'draft')}
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-300">{bid.location || 'N/A'}</span>
                </div>
              </td>
              <td className="py-4 px-6">
                <div className="flex flex-col">
                  <div className="text-slate-300">{formatDate(bid.createdAt || bid.created_at)}</div>
                  <div className="text-xs text-slate-500">
                    by {bid.created_by || 'system'}
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${getCompetitivenessColor(bid.competitiveness?.score || 0)}`}>
                  <Target className="w-3 h-3" />
                  {bid.competitiveness?.score || 0}%
                </div>
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => router.push(`/bids/${bid._id}`)}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => router.push(`/pricing-agent?edit=${bid._id}`)}
                    className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-900/20 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const BidCardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {currentBids.map((bid) => (
        <div key={bid._id} className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 hover:border-slate-600/50 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {getStatusBadge(bid.status || 'draft')}
                <div className={`px-2 py-1 rounded text-xs font-bold ${getCompetitivenessColor(bid.competitiveness?.score || 0)}`}>
                  {bid.competitiveness?.score || 0}%
                </div>
              </div>
              <h3 className="text-lg font-bold text-white line-clamp-2 mb-1">{bid.tender_name}</h3>
              <div className="text-sm text-cyan-300 font-mono mb-1">{bid.bid_id}</div>
            </div>
            <input
              type="checkbox"
              checked={selectedBids.includes(bid._id)}
              onChange={() => handleSelectBid(bid._id)}
              className="rounded border-slate-600 bg-slate-700 text-purple-500 focus:ring-purple-500"
            />
          </div>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-slate-400 text-sm">Price</div>
                <div className="text-2xl font-black text-white">{formatCurrency(bid.price || 0)}</div>
              </div>
              <div className="text-right">
                <div className="text-slate-400 text-sm">Area</div>
                <div className="text-lg font-bold text-white">{bid.total_area?.toLocaleString()} sq.ft</div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-500" />
                <span className="text-slate-300 text-sm">{bid.location || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-slate-500" />
                <span className="text-slate-300 text-sm">{bid.project_type || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-500" />
                <span className="text-slate-300 text-sm">{formatDate(bid.createdAt || bid.created_at)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-500" />
                <span className="text-slate-300 text-sm">{bid.created_by || 'system'}</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
            <div className="text-xs text-slate-500">
              Tender: {bid.tender_id}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => router.push(`/bids/${bid._id}`)}
                className="px-3 py-1.5 text-sm bg-slate-800 text-white rounded-lg hover:bg-slate-700"
              >
                View
              </button>
              <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const StatusFilterButtons = () => (
    <div className="flex flex-wrap gap-2 mb-6">
      {statusOptions.map((option) => {
        const Icon = option.icon;
        const isActive = statusFilter === option.value;
        
        return (
          <button
            key={option.value}
            onClick={() => setStatusFilter(option.value)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${isActive 
              ? `${option.color} text-white` 
              : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{option.label}</span>
            {option.value !== 'all' && (
              <span className={`text-xs px-1.5 py-0.5 rounded ${isActive ? 'bg-white/20' : 'bg-slate-700'}`}>
                {stats[option.value] || 0}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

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
              {notification.type === "success" ? <CheckCircle className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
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
                  Pricing Dashboard
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Monitor and manage all pricing bids in one place
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={fetchAllBids}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                
                <div className="flex items-center border border-slate-700 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('table')}
                    className={`p-2 ${viewMode === 'table' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
                    title="Table View"
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('card')}
                    className={`p-2 ${viewMode === 'card' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
                    title="Card View"
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/20 backdrop-blur-xl rounded-2xl border border-blue-500/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-300 text-sm mb-2">Total Bids</div>
                  <div className="text-4xl font-black text-white">{stats.total}</div>
                  <div className="text-sm text-slate-400 mt-1">
                    {formatCurrency(stats.totalValue)} total value
                  </div>
                </div>
                <BarChart3 className="w-12 h-12 text-blue-400 opacity-50" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-emerald-900/30 to-teal-900/20 backdrop-blur-xl rounded-2xl border border-emerald-500/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-300 text-sm mb-2">Active Bids</div>
                  <div className="text-4xl font-black text-white">{stats.draft + stats.calculated + stats.submitted}</div>
                  <div className="text-sm text-slate-400 mt-1">
                    {stats.approved} approved • {stats.won} won
                  </div>
                </div>
                <TrendingUp className="w-12 h-12 text-emerald-400 opacity-50" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-violet-900/20 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-300 text-sm mb-2">Avg. Bid Value</div>
                  <div className="text-4xl font-black text-white">{formatCurrency(stats.avgPrice)}</div>
                  <div className="text-sm text-slate-400 mt-1">
                    {stats.total > 0 ? (stats.totalValue / stats.total).toLocaleString() : 0} per bid
                  </div>
                </div>
                <DollarSign className="w-12 h-12 text-purple-400 opacity-50" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-amber-900/30 to-yellow-900/20 backdrop-blur-xl rounded-2xl border border-amber-500/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-slate-300 text-sm mb-2">Success Rate</div>
                  <div className="text-4xl font-black text-white">
                    {stats.total > 0 ? Math.round(((stats.won + stats.approved) / stats.total) * 100) : 0}%
                  </div>
                  <div className="text-sm text-slate-400 mt-1">
                    {stats.won} won • {stats.lost} lost
                  </div>
                </div>
                <Award className="w-12 h-12 text-amber-400 opacity-50" />
              </div>
            </div>
          </div>
          
          {/* Controls */}
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search bids by name, ID, location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4">
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">Last 7 Days</option>
                  <option value="month">Last 30 Days</option>
                  <option value="quarter">Last 90 Days</option>
                </select>
                
                <select
                  value={itemsPerPage}
                  onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  className="px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                >
                  <option value={10}>10 per page</option>
                  <option value={20}>20 per page</option>
                  <option value={50}>50 per page</option>
                  <option value={100}>100 per page</option>
                </select>
                
                <button
                  onClick={handleExport}
                  disabled={exportLoading || filteredBids.length === 0}
                  className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-bold hover:shadow-lg disabled:opacity-50"
                >
                  {exportLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <DownloadCloud className="w-4 h-4" />
                  )}
                  Export ({selectedBids.length || 'All'})
                </button>
              </div>
            </div>
            
            {/* Status Filters */}
            <div className="mt-6">
              <StatusFilterButtons />
            </div>
            
            {/* Selection Info */}
            {selectedBids.length > 0 && (
              <div className="mt-4 p-4 bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-xl border border-purple-500/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-white font-bold">{selectedBids.length} bids selected</div>
                      <div className="text-slate-400 text-sm">
                        {formatCurrency(
                          filteredBids
                            .filter(bid => selectedBids.includes(bid._id))
                            .reduce((sum, bid) => sum + (bid.price || 0), 0)
                        )} total value
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedBids([])}
                      className="px-4 py-2 text-slate-300 hover:text-white"
                    >
                      Clear
                    </button>
                    <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg">
                      Bulk Actions
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Bids Table/Cards */}
          <div className="mb-8">
            {loading ? (
              <div className="text-center py-12">
                <RefreshCw className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
                <div className="text-white text-lg">Loading bids...</div>
              </div>
            ) : filteredBids.length === 0 ? (
              <div className="text-center py-12 bg-slate-900/50 rounded-2xl">
                <FileText className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                <h3 className="text-2xl font-black text-white mb-2">No Bids Found</h3>
                <p className="text-slate-400">
                  {searchTerm || statusFilter !== 'all' || dateRange !== 'all' 
                    ? 'Try adjusting your filters'
                    : 'No bids have been created yet'}
                </p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-slate-300">
                    Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredBids.length)} of{' '}
                    <span className="text-white font-bold">{filteredBids.length}</span> bids
                  </div>
                  <div className="text-slate-400 text-sm">
                    Sorted by: {sortConfig.key.replace('_', ' ')} ({sortConfig.direction})
                  </div>
                </div>
                
                {viewMode === 'table' ? <BidTable /> : <BidCardView />}
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-8">
                    <button
                      onClick={() => paginate(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="px-4 py-2 bg-slate-800 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700"
                    >
                      Previous
                    </button>
                    
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => paginate(pageNum)}
                          className={`w-10 h-10 rounded-lg ${currentPage === pageNum
                              ? 'bg-purple-600 text-white'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    
                    {totalPages > 5 && currentPage < totalPages - 2 && (
                      <>
                        <span className="text-slate-500">...</span>
                        <button
                          onClick={() => paginate(totalPages)}
                          className="w-10 h-10 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700"
                        >
                          {totalPages}
                        </button>
                      </>
                    )}
                    
                    <button
                      onClick={() => paginate(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 bg-slate-800 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
          
          {/* Quick Stats */}
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Status Distribution</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {statusOptions.filter(opt => opt.value !== 'all').map((option) => {
                const count = stats[option.value] || 0;
                const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
                const Icon = option.icon;
                
                return (
                  <div key={option.value} className="text-center">
                    <div className={`w-16 h-16 ${option.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-white font-bold text-lg">{count}</div>
                    <div className="text-slate-400 text-sm">{option.label}</div>
                    <div className="text-xs text-slate-500">{percentage.toFixed(1)}%</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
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

export default DashboardPage;