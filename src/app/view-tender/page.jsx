"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Calendar,
  FileText,
  TrendingUp,
  Loader2,
  CheckCircle,
  AlertCircle,
  Eye,
  Download,
  Filter,
  RefreshCw,
  Building2,
  DollarSign,
  Clock,
  Award,
  MapPin,
  Zap,
  Activity,
  Bell,
} from "lucide-react";
import Navbar from "@/components/Navbar";
const SalesAgentApp = () => {
  const [tenders, setTenders] = useState([]);
  const [selectedTender, setSelectedTender] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoGenerate, setAutoGenerate] = useState(false);
  const [filterDays, setFilterDays] = useState(90);
  const [notification, setNotification] = useState(null);
  const [generatingTender, setGeneratingTender] = useState(false);
  const [viewTransition, setViewTransition] = useState(false);
  const intervalRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [pulseEffect, setPulseEffect] = useState(false);

  useEffect(() => {
    loadTendersFromDB();
  }, [filterDays]);

  useEffect(() => {
    if (autoGenerate) {
      intervalRef.current = setInterval(() => {
        generateAndStoreTender();
      }, 30000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoGenerate]);

  const loadTendersFromDB = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/tenders?days=${filterDays}`);
      const result = await response.json();

      if (result.success) {
        setTenders(result.data);
      }
    } catch (error) {
      console.error("Error loading tenders:", error);
      showNotification("error", "Failed to load tenders");
    }
    setLoading(false);
  };

  const saveTenderToDB = async () => {
    try {
      const response = await fetch("/api/tenders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}", // backend generates tender
      });

      const result = await response.json();

      if (result.success) {
        return result.data;
      } else {
        throw new Error(result.error || "Failed");
      }
    } catch (error) {
      console.error("Error saving tender:", error);
      throw error;
    }
  };

  const generateTenderId = () => {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(Math.random() * 90000) + 10000;
    return `AP/TND/${year}/${randomNum}`;
  };

  const generateAndStoreTender = async () => {
    setGeneratingTender(true);
    setPulseEffect(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const savedTender = await saveTenderToDB();

      setTenders((prev) => {
        const updated = [savedTender, ...prev].sort(
          (a, b) =>
            new Date(a.schedule.submissionDeadline) -
            new Date(b.schedule.submissionDeadline)
        );
        return updated;
      });

      showNotification(
        "success",
        `New tender generated: ${savedTender.tenderId}`
      );
    } catch (error) {
      showNotification("error", "Failed to store tender");
    }

    setGeneratingTender(false);
    setTimeout(() => setPulseEffect(false), 500);
  };

  // enriched but schema-compatible mock (kept here in case you ever call it)
  const generateMockTender = () => {
    const categories = [
      "Interior Painting",
      "Exterior Coating",
      "Industrial Coating",
      "Waterproofing",
      "Wood Finishing",
    ];
    const locations = [
      "Mumbai",
      "Delhi",
      "Bangalore",
      "Hyderabad",
      "Chennai",
      "Pune",
      "Kolkata",
    ];
    const projects = [
      "Commercial Complex",
      "Residential Township",
      "Industrial Facility",
      "Educational Institution",
      "Healthcare Facility",
      "Government Building",
      "Corporate Office",
      "Warehouse Complex",
    ];

    const category = categories[Math.floor(Math.random() * categories.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    const project = projects[Math.floor(Math.random() * projects.length)];

    const daysUntilDue = Math.floor(Math.random() * 90) + 1;
    const submissionDeadline = new Date();
    submissionDeadline.setDate(submissionDeadline.getDate() + daysUntilDue);

    const issueDate = new Date();
    const preBidDate = new Date();
    preBidDate.setDate(preBidDate.getDate() + 7);
    const openingDate = new Date(submissionDeadline);
    openingDate.setDate(openingDate.getDate() + 2);

    const contractMin = Math.floor(Math.random() * 50) + 10;
    const contractMax = contractMin + Math.floor(Math.random() * 50) + 20;

    const builtUpArea = Math.floor(Math.random() * 80000) + 20000;
    const numberOfBlocks = Math.floor(Math.random() * 6) + 2;
    const floorCount = Math.floor(Math.random() * 10) + 4;

    return {
      tenderId: generateTenderId(),
      title: `Supply and Application of Paints for ${project} - ${location}`,
      issuedBy: {
        company: "Asian Paints Limited",
        address:
          "Asian Paints House, 6A, Shantinagar, Santacruz (E), Mumbai – 400055, India",
      },
      scopeOfWork: {
        summary: `Complete painting and coating services for ${project.toLowerCase()} having approx. ${builtUpArea.toLocaleString(
          "en-IN"
        )} sq.ft built-up area across ${numberOfBlocks} blocks and ${floorCount} floors.`,
        items: [
          `Surface preparation and painting of internal walls, ceilings and columns for approx. ${(
            builtUpArea * 0.7
          ).toLocaleString("en-IN")} sq.ft.`,
          `Surface preparation and painting of external façade, podium and parapet walls for approx. ${(
            builtUpArea * 0.5
          ).toLocaleString("en-IN")} sq.ft.`,
          "Supply of approved Asian Paints primers, putty, interior and exterior emulsions as per BOQ.",
          "Surface preparation (cleaning, crack filling, putty application, primer, sanding) for all treated areas.",
          "Application of specified number of coats with mechanized tools wherever feasible.",
          "Erection and dismantling of scaffolding, ladders and working platforms required for all heights.",
          "Protection of existing finishes, glazing, metal works and services during execution and final cleaning.",
          "Disposal of debris and waste material as per local environmental regulations.",
        ],
      },
      eligibilityCriteria: {
        gstRequired: true,
        minExperience: Math.floor(Math.random() * 3) + 3,
        minTurnover: Math.floor(Math.random() * 50) + 50,
        turnoverPeriod: 3,
      },
      schedule: {
        issueDate: issueDate.toISOString(),
        preBidMeetingDate: preBidDate.toISOString(),
        submissionDeadline: submissionDeadline.toISOString(),
        openingDate: openingDate.toISOString(),
      },
      technicalSpecs: {
        products: [
          "Premium Interior Emulsion (low VOC)",
          "High performance Exterior Emulsion with 7-year warranty",
          "Acrylic Wall Putty",
          "Alkali Resistant Primer",
          category,
        ],
        surfacePreparation: [
          "Removal of loose particles, algae, fungus and efflorescence with wire brushing / pressure washing.",
          "Crack filling with approved crack filler for all visible cracks.",
          "Application of one coat primer and required coats of putty with sanding between coats.",
          "Final smoothening and dust removal prior to paint application.",
        ],
        qualityStandards: [
          "ISO 9001:2015 Quality Management System",
          "Compliance with Asian Paints application guidelines",
          "VOC compliant products as per local environmental norms",
          "Site inspection and joint measurement with client representative.",
        ],
      },
      commercial: {
        emdAmount: Math.floor(Math.random() * 500000) + 100000,
        contractValue: {
          min: contractMin,
          max: contractMax,
        },
        paymentTerms: {
          advance: 20,
          milestone: 50,
          balance: 30,
        },
      },
      completionPeriod: {
        value: Math.floor(Math.random() * 8) + 4,
        unit: "weeks",
      },
      warrantyPeriod: Math.floor(Math.random() * 12) + 12,
      location,
      category,
      status: "active",
      priority: daysUntilDue <= 15 ? "high" : daysUntilDue <= 45 ? "medium" : "low",
    };
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const selectTender = (tender) => {
    setViewTransition(true);
    setTimeout(() => {
      setSelectedTender(tender);
      setViewTransition(false);
    }, 250);
  };

  const getDaysUntilDue = (date) => {
    return Math.ceil(
      (new Date(date) - new Date()) / (1000 * 60 * 60 * 24)
    );
  };

  const getFilteredTenders = () => {
    let filtered = tenders.filter((t) => {
      const daysLeft = getDaysUntilDue(t.schedule.submissionDeadline);
      return daysLeft <= filterDays && daysLeft > 0;
    });

    if (searchQuery) {
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.tenderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const essentialScopeSummary = (tender) => {
    if (!tender.scopeOfWork?.summary) return "";
    return tender.scopeOfWork.summary.length > 180
      ? tender.scopeOfWork.summary.slice(0, 180) + "..."
      : tender.scopeOfWork.summary;
  };

  return (
    <>
      {/* <Navbar /> */}
      <div className="pt-24 min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">

        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow"></div>
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div
            className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-xl border-2 transform transition-all duration-500 animate-slide-in-right ${notification.type === "success"
              ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-400/50 text-green-100"
              : "bg-gradient-to-r from-red-500/20 to-rose-500/20 border-red-400/50 text-red-100"
              }`}
          >
            <div className="flex items-center gap-3">
              {notification.type === "success" ? (
                <CheckCircle className="w-6 h-6 animate-scale-in" />
              ) : (
                <AlertCircle className="w-6 h-6 animate-scale-in" />
              )}
              <span className="font-semibold">{notification.message}</span>
            </div>
          </div>
        )}

        <div className="relative z-10">
          {/* Header */}
          <header className="bg-slate-900/80 backdrop-blur-xl border-b-2 border-blue-500/30 sticky top-0 z-40 shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-75 animate-pulse"></div>
                    <div className="relative p-4 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl">
                      <FileText className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient">
                      Sales Agent AI
                    </h1>
                    <p className="text-blue-300 text-sm font-semibold flex items-center gap-2 mt-1">
                      <Activity className="w-4 h-4" />
                      Smart Tender Discovery for Bidders
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div
                      className={`w-3 h-3 rounded-full ${autoGenerate ? "bg-green-400 animate-pulse" : "bg-slate-600"
                        }`}
                    ></div>
                    <span className="text-slate-300 text-sm font-semibold">
                      {autoGenerate ? "Auto-Gen Active" : "Auto-Gen Inactive"}
                    </span>
                  </div>
                  <button
                    onClick={() => setAutoGenerate(!autoGenerate)}
                    className={`hidden md:flex px-5 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 ${autoGenerate
                      ? "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800"
                      : "bg-gradient-to-r from-emerald-500 to-green-600 text-white hover:from-emerald-600 hover:to-green-700"
                      }`}
                  >
                    <div className="flex items-center gap-2">
                      {autoGenerate ? (
                        <Bell className="w-5 h-5" />
                      ) : (
                        <Zap className="w-5 h-5" />
                      )}
                      {autoGenerate ? "Stop Auto" : "Auto Generate"}
                    </div>
                  </button>
                  <button
                    onClick={generateAndStoreTender}
                    disabled={generatingTender}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 transform hover:scale-105 disabled:transform-none"
                  >
                    {generatingTender ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-5 h-5" />
                        Generate Tender
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </header>

          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Generating Indicator */}
            {generatingTender && (
              <div className="mb-8 p-6 bg-gradient-to-r from-blue-900/40 to-purple-900/40 backdrop-blur-xl rounded-2xl border-2 border-blue-500/50 shadow-2xl animate-slide-down">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
                    <div className="absolute inset-0 bg-blue-400 blur-xl opacity-50"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">
                      Generating Bid‑Ready Tender
                    </h3>
                    <p className="text-blue-300 text-sm">
                      AI is preparing a scoped tender with key commercial and
                      eligibility details for bidders.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            {/* Stats Dashboard */}
            {!selectedTender && tenders.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div
                  className={`group p-6 bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-xl rounded-2xl border-2 border-blue-400/30 shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 hover:scale-105 cursor-pointer ${pulseEffect ? "animate-pulse-once" : ""
                    }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <FileText className="w-10 h-10 text-blue-400 group-hover:scale-110 transition-transform" />
                    <TrendingUp className="w-6 h-6 text-blue-400 group-hover:rotate-12 transition-transform" />
                  </div>
                  <div className="text-4xl font-black text-white mb-1">
                    {tenders.length}
                  </div>
                  <div className="text-blue-300 font-semibold">
                    Total Opportunities
                  </div>
                </div>

                <div className="group p-6 bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur-xl rounded-2xl border-2 border-red-400/30 shadow-2xl hover:shadow-red-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <AlertCircle className="w-10 h-10 text-red-400 group-hover:scale-110 transition-transform" />
                    <TrendingUp className="w-6 h-6 text-red-400 group-hover:rotate-12 transition-transform" />
                  </div>
                  <div className="text-4xl font-black text-white mb-1">
                    {tenders.filter((t) => t.priority === "high").length}
                  </div>
                  <div className="text-red-300 font-semibold">
                    High Priority Bids
                  </div>
                </div>

                <div className="group p-6 bg-gradient-to-br from-yellow-500/20 to-orange-600/20 backdrop-blur-xl rounded-2xl border-2 border-yellow-400/30 shadow-2xl hover:shadow-yellow-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <Calendar className="w-10 h-10 text-yellow-400 group-hover:scale-110 transition-transform" />
                    <Clock className="w-6 h-6 text-yellow-400 group-hover:rotate-12 transition-transform" />
                  </div>
                  <div className="text-4xl font-black text-white mb-1">
                    {
                      tenders.filter(
                        (t) =>
                          getDaysUntilDue(t.schedule.submissionDeadline) <= 30
                      ).length
                    }
                  </div>
                  <div className="text-yellow-300 font-semibold">
                    Closing in 30 Days
                  </div>
                </div>

                <div className="group p-6 bg-gradient-to-br from-green-500/20 to-emerald-600/20 backdrop-blur-xl rounded-2xl border-2 border-green-400/30 shadow-2xl hover:shadow-green-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <CheckCircle className="w-10 h-10 text-green-400 group-hover:scale-110 transition-transform" />
                    <Award className="w-6 h-6 text-green-400 group-hover:rotate-12 transition-transform" />
                  </div>
                  <div className="text-4xl font-black text-white mb-1">
                    {tenders.filter((t) => t.status === "active").length}
                  </div>
                  <div className="text-green-300 font-semibold">
                    Open for Bidding
                  </div>
                </div>
              </div>
            )}

            {/* Tender Details View (bidder-focused) */}
            {selectedTender ? (
              <div
                className={`space-y-6 ${viewTransition ? "animate-fade-out" : "animate-fade-in-up"
                  }`}
              >
                <button
                  onClick={() => setSelectedTender(null)}
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-all font-semibold group"
                >
                  <span className="transform group-hover:-translate-x-1 transition-transform">
                    ←
                  </span>
                  Back to Opportunities
                </button>

                <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden animate-slide-up">
                  {/* Top strip */}
                  <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

                    <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="px-4 py-1.5 bg-white/15 backdrop-blur-sm rounded-xl text-white text-xs font-black border border-white/30">
                            {selectedTender.tenderId}
                          </span>
                          <span
                            className={`px-4 py-1.5 rounded-xl font-black text-xs backdrop-blur-sm border ${selectedTender.priority === "high"
                              ? "bg-red-500/30 text-red-100 border-red-400/50"
                              : selectedTender.priority === "medium"
                                ? "bg-yellow-500/30 text-yellow-100 border-yellow-400/50"
                                : "bg-green-500/30 text-green-100 border-green-400/50"
                              }`}
                          >
                            {selectedTender.priority.toUpperCase()} PRIORITY
                          </span>
                          <span className="px-4 py-1.5 rounded-xl bg-slate-900/40 border border-white/20 text-xs font-semibold text-slate-50 flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Closes in{" "}
                            {getDaysUntilDue(
                              selectedTender.schedule.submissionDeadline
                            )}{" "}
                            days
                          </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                          {selectedTender.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-blue-50">
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/40 border border-blue-300/40">
                            <Building2 className="w-4 h-4" />
                            {selectedTender.issuedBy.company}
                          </span>
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/40 border border-purple-300/40">
                            <MapPin className="w-4 h-4" />
                            {selectedTender.location}
                          </span>
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/40 border border-emerald-300/40">
                            <Zap className="w-4 h-4" />
                            {selectedTender.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 items-end justify-between">
                        <div className="text-right">
                          <div className="text-xs text-blue-100/80 font-semibold">
                            Est. Contract Value
                          </div>
                          <div className="text-xl md:text-2xl font-black text-white">
                            ₹
                            {
                              selectedTender.commercial.contractValue.min
                            } - ₹
                            {
                              selectedTender.commercial.contractValue.max
                            }{" "}
                            Cr
                          </div>
                          <div className="text-xs text-blue-100/80">
                            EMD:{" "}
                            {formatCurrency(
                              selectedTender.commercial.emdAmount
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-10 space-y-8">
                    {/* Essential summary strip */}
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="p-5 bg-slate-900/80 rounded-2xl border border-slate-700/80 flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
                          <Calendar className="w-4 h-4 text-blue-400" />
                          Key Dates
                        </div>
                        <div className="text-sm text-slate-200 space-y-1">
                          <div className="flex justify-between">
                            <span>Issue</span>
                            <span>
                              {new Date(
                                selectedTender.schedule.issueDate
                              ).toLocaleDateString("en-IN")}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Pre‑bid</span>
                            <span>
                              {new Date(
                                selectedTender.schedule.preBidMeetingDate
                              ).toLocaleDateString("en-IN")}
                            </span>
                          </div>
                          <div className="flex justify-between font-semibold text-blue-300">
                            <span>Submission</span>
                            <span>
                              {new Date(
                                selectedTender.schedule.submissionDeadline
                              ).toLocaleDateString("en-IN")}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Opening</span>
                            <span>
                              {new Date(
                                selectedTender.schedule.openingDate
                              ).toLocaleDateString("en-IN")}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-5 bg-slate-900/80 rounded-2xl border border-slate-700/80 flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
                          <Award className="w-4 h-4 text-emerald-400" />
                          Eligibility Snapshot
                        </div>
                        <div className="text-sm text-slate-200 space-y-1">
                          <div className="flex justify-between">
                            <span>GST</span>
                            <span className="font-semibold text-emerald-400">
                              {selectedTender.eligibilityCriteria.gstRequired
                                ? "Required"
                                : "Not specified"}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Experience</span>
                            <span>
                              {
                                selectedTender.eligibilityCriteria
                                  .minExperience
                              }{" "}
                              yrs+
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Min Turnover</span>
                            <span>
                              ₹
                              {
                                selectedTender.eligibilityCriteria
                                  .minTurnover
                              }{" "}
                              Lakhs (last{" "}
                              {
                                selectedTender.eligibilityCriteria
                                  .turnoverPeriod
                              }{" "}
                              yrs)
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-5 bg-slate-900/80 rounded-2xl border border-slate-700/80 flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
                          <DollarSign className="w-4 h-4 text-green-400" />
                          Payment Snapshot
                        </div>
                        <div className="text-sm text-slate-200 space-y-1">
                          <div className="flex justify-between">
                            <span>Advance</span>
                            <span>
                              {
                                selectedTender.commercial.paymentTerms
                                  .advance
                              }
                              %
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Milestone</span>
                            <span>
                              {
                                selectedTender.commercial.paymentTerms
                                  .milestone
                              }
                              %
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Balance</span>
                            <span>
                              {
                                selectedTender.commercial.paymentTerms
                                  .balance
                              }
                              %
                            </span>
                          </div>
                          <div className="pt-2 text-xs text-slate-400">
                            Completion:{" "}
                            {
                              selectedTender.completionPeriod.value
                            }{" "}
                            {selectedTender.completionPeriod.unit} | Warranty:{" "}
                            {selectedTender.warrantyPeriod} months
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Scope of Work – bidder focused */}
                    <div className="p-7 bg-gradient-to-br from-blue-950/60 via-slate-900/80 to-purple-950/60 backdrop-blur-sm rounded-2xl border border-blue-500/30 hover:border-blue-400/60 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-500/20 rounded-lg">
                            <FileText className="w-5 h-5 text-blue-300" />
                          </div>
                          <div>
                            <h3 className="text-xl font-black text-white">
                              Scope of Work (Area & Scope)
                            </h3>
                            <p className="text-xs text-slate-400">
                              Area to be painted with key execution items for estimation.
                            </p>
                          </div>
                        </div>

                        {/* Quick area chips parsed from summary text; still uses same schema */}
                        <div className="flex flex-wrap gap-2 text-xs md:text-sm">
                          {/* Built-up area */}
                          <div className="px-3 py-1 rounded-full bg-slate-900/70 border border-blue-500/40 text-blue-100 flex items-center gap-2">
                            <MapPin className="w-3 h-3" />
                            <span>
                              {(() => {
                                const summary = selectedTender.scopeOfWork?.summary || "";
                                const match = summary.match(/([0-9,]+)\s*sq\.ft/i);
                                return match ? match[1] : "N/A";
                              })()}{" "}
                              sq.ft built-up
                            </span>
                          </div>

                          {/* Blocks */}
                          <div className="px-3 py-1 rounded-full bg-slate-900/70 border border-emerald-500/40 text-emerald-100 flex items-center gap-2">
                            <Building2 className="w-3 h-3" />
                            <span>
                              {(() => {
                                const summary = selectedTender.scopeOfWork?.summary || "";
                                const match = summary.match(/(\d+)\s*blocks?/i);
                                return match ? match[1] : "N/A";
                              })()}{" "}
                              blocks
                            </span>
                          </div>

                          {/* Floors */}
                          <div className="px-3 py-1 rounded-full bg-slate-900/70 border border-purple-500/40 text-purple-100 flex items-center gap-2">
                            <Activity className="w-3 h-3" />
                            <span>
                              {(() => {
                                const summary = selectedTender.scopeOfWork?.summary || "";
                                const match = summary.match(/(\d+)\s*floors?/i);
                                return match ? match[1] : "N/A";
                              })()}{" "}
                              floors
                            </span>
                          </div>
                        </div>


                      </div>

                      {/* Full summary text */}
                      <p className="text-slate-200 text-sm md:text-base mb-5">
                        {selectedTender.scopeOfWork.summary}
                      </p>

                      {/* Key items in responsive grid */}
                      <div className="grid md:grid-cols-2 gap-3">
                        {selectedTender.scopeOfWork.items.slice(0, 6).map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 p-3 bg-slate-900/70 rounded-xl hover:bg-slate-800/80 transition-all duration-300 group"
                          >
                            <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                            <span className="text-slate-100 text-sm font-medium">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technical glance */}
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-700/80">
                        <div className="text-xs font-semibold text-orange-300 uppercase tracking-wide mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4" />
                          Key Products
                        </div>
                        <div className="space-y-2 text-sm text-slate-200">
                          {selectedTender.technicalSpecs.products
                            .slice(0, 4)
                            .map((p, idx) => (
                              <div
                                key={idx}
                                className="px-3 py-1.5 bg-slate-800/80 rounded-lg"
                              >
                                {p}
                              </div>
                            ))}
                        </div>
                      </div>

                      <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-700/80">
                        <div className="text-xs font-semibold text-blue-300 uppercase tracking-wide mb-3">
                          Surface Preparation
                        </div>
                        <ul className="space-y-1.5 text-sm text-slate-200 list-disc list-inside">
                          {selectedTender.technicalSpecs.surfacePreparation
                            .slice(0, 3)
                            .map((p, idx) => (
                              <li key={idx}>{p}</li>
                            ))}
                        </ul>
                      </div>

                      <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-700/80">
                        <div className="text-xs font-semibold text-emerald-300 uppercase tracking-wide mb-3">
                          Quality / Compliance
                        </div>
                        <ul className="space-y-1.5 text-sm text-slate-200 list-disc list-inside">
                          {selectedTender.technicalSpecs.qualityStandards
                            .slice(0, 3)
                            .map((p, idx) => (
                              <li key={idx}>{p}</li>
                            ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action bar */}
                    <div className="flex flex-col md:flex-row gap-4 pt-4 border-t border-slate-800/70">
                      <button className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-xl font-black text-sm md:text-base transition-all duration-300 shadow-2xl hover:shadow-blue-500/40 transform hover:scale-105 hover:rotate-1">
                        <div className="flex items-center justify-center gap-3">
                          <Zap className="w-5 h-5" />
                          I am Interested – Share Details
                        </div>
                      </button>
                      <button className="px-6 py-4 bg-slate-900 text-white rounded-xl font-semibold text-sm md:text-base transition-all duration-300 shadow-xl hover:shadow-slate-500/40 hover:bg-slate-800 transform hover:scale-105 flex items-center justify-center gap-2">
                        <Download className="w-5 h-5" />
                        Download Summary PDF
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Search and Filter */}
                {tenders.length > 0 && (
                  <div className="mb-8 space-y-4">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
                        <input
                          type="text"
                          placeholder="Search by title, ID, location, or category..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-12 pr-4 py-4 bg-slate-900/70 backdrop-blur-xl text-white rounded-xl border-2 border-slate-700 focus:border-blue-500 focus:outline-none transition-all duration-300 font-semibold placeholder-slate-500"
                        />
                      </div>
                      <div className="flex items-center gap-4 px-6 py-4 bg-slate-900/70 backdrop-blur-xl rounded-xl border-2 border-slate-700">
                        <Filter className="w-5 h-5 text-slate-400" />
                        <span className="text-slate-300 font-semibold">
                          Due within:
                        </span>
                        <select
                          value={filterDays}
                          onChange={(e) =>
                            setFilterDays(Number(e.target.value))
                          }
                          className="px-4 py-2 bg-slate-950 text-white rounded-lg border-2 border-slate-700 focus:outline-none focus:border-blue-500 font-bold cursor-pointer"
                        >
                          <option value={30}>30 days</option>
                          <option value={60}>60 days</option>
                          <option value={90}>90 days</option>
                        </select>
                        <span className="text-blue-400 font-black">
                          {getFilteredTenders().length} tenders
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* List / empty states */}
                {loading && tenders.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-32">
                    <Loader2 className="w-20 h-20 text-blue-400 animate-spin mb-6" />
                    <p className="text-slate-400 text-lg font-semibold">
                      Loading bid opportunities...
                    </p>
                  </div>
                ) : tenders.length === 0 ? (
                  <div className="text-center py-32">
                    <div className="relative inline-block mb-8">
                      <Search className="w-32 h-32 text-slate-700 animate-pulse" />
                      <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20"></div>
                    </div>
                    <h3 className="text-4xl font-black text-white mb-4">
                      No Tenders Yet
                    </h3>
                    <p className="text-slate-400 text-lg mb-8">
                      Click “Generate Tender” to create high‑quality opportunities
                      for bidders.
                    </p>
                  </div>
                ) : getFilteredTenders().length === 0 ? (
                  <div className="text-center py-32">
                    <Filter className="w-32 h-32 text-slate-700 mx-auto mb-8" />
                    <h3 className="text-4xl font-black text-white mb-4">
                      No Matching Tenders
                    </h3>
                    <p className="text-slate-400 text-lg">
                      Try adjusting your search or filter criteria.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {getFilteredTenders().map((tender, idx) => (
                      <div
                        key={tender._id}
                        className="group bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl hover:shadow-blue-500/30 hover:border-blue-500/60 transition-all duration-500 overflow-hidden cursor-pointer transform hover:scale-[1.02] hover:-translate-y-1 animate-fade-in-up"
                        style={{ animationDelay: `${idx * 80}ms` }}
                        onClick={() => selectTender(tender)}
                      >
                        <div
                          className={`h-1.5 bg-gradient-to-r ${tender.priority === "high"
                            ? "from-red-500 via-red-600 to-red-700"
                            : tender.priority === "medium"
                              ? "from-yellow-500 via-yellow-600 to-orange-600"
                              : "from-green-500 via-green-600 to-emerald-600"
                            }`}
                        ></div>

                        <div className="p-5">
                          <div className="flex items-start justify-between mb-4 gap-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <span className="px-3 py-1 bg-blue-500/15 backdrop-blur-sm text-blue-300 rounded-lg text-[10px] font-black border border-blue-400/30">
                                  {tender.tenderId}
                                </span>
                                <span
                                  className={`px-3 py-1 rounded-lg text-[10px] font-black backdrop-blur-sm border ${tender.priority === "high"
                                    ? "bg-red-500/20 text-red-300 border-red-400/30"
                                    : tender.priority === "medium"
                                      ? "bg-yellow-500/20 text-yellow-300 border-yellow-400/30"
                                      : "bg-green-500/20 text-green-300 border-green-400/30"
                                    }`}
                                >
                                  {tender.priority.toUpperCase()}
                                </span>
                                <span className="px-3 py-1 bg-purple-500/15 backdrop-blur-sm text-purple-300 rounded-lg text-[10px] font-black border border-purple-400/30">
                                  {tender.category}
                                </span>
                              </div>
                              <h3 className="text-lg font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300 line-clamp-2 leading-tight">
                                {tender.title}
                              </h3>
                            </div>
                            <div className="ml-2">
                              <div className="p-3 bg-slate-800/60 rounded-xl group-hover:bg-blue-500/20 transition-all duration-300">
                                <Eye className="w-5 h-5 text-slate-400 group-hover:text-blue-400 group-hover:scale-110 transition-all" />
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-slate-300 text-xs">
                              <Building2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                              <span className="font-semibold truncate">
                                {tender.issuedBy.company}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-300 text-xs">
                              <MapPin className="w-4 h-4 text-purple-400 flex-shrink-0" />
                              <span className="font-semibold">
                                {tender.location}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 line-clamp-2">
                              {essentialScopeSummary(tender)}
                            </p>
                            {tender.scopeOfWork?.summary?.match(/([0-9,]+) sq\.ft/) && (
                              <p className="text-[11px] text-blue-300 mt-1">
                                Approx.{" "}
                                {
                                  tender.scopeOfWork.summary
                                    .match(/([0-9,]+) sq\.ft/)?.[1]
                                }{" "}
                                sq.ft painting area
                              </p>
                            )}

                          </div>

                          <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800/60">
                            <div className="flex flex-col gap-1 text-xs text-slate-300">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-orange-400 flex-shrink-0" />
                                <span>
                                  Due{" "}
                                  {new Date(
                                    tender.schedule.submissionDeadline
                                  ).toLocaleDateString("en-IN", {
                                    day: "2-digit",
                                    month: "short",
                                  })}
                                </span>
                              </div>
                              <span
                                className={`inline-flex items-center justify-center px-2 py-0.5 rounded-md font-black text-[11px] w-fit ${getDaysUntilDue(
                                  tender.schedule.submissionDeadline
                                ) <= 15
                                  ? "bg-red-500/15 text-red-400"
                                  : getDaysUntilDue(
                                    tender.schedule.submissionDeadline
                                  ) <= 30
                                    ? "bg-yellow-500/15 text-yellow-400"
                                    : "bg-green-500/15 text-green-400"
                                  }`}
                              >
                                {getDaysUntilDue(
                                  tender.schedule.submissionDeadline
                                )}
                                d left
                              </span>
                            </div>

                            <div className="flex flex-col items-end gap-1 text-xs text-slate-300">
                              <div className="flex items-center gap-1 text-green-400 font-black">
                                <DollarSign className="w-4 h-4" />
                                <span>
                                  ₹
                                  {tender.commercial.contractValue.min}-
                                  {tender.commercial.contractValue.max} Cr
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-slate-400">
                                <Clock className="w-4 h-4" />
                                <span>
                                  {tender.completionPeriod.value}{" "}
                                  {tender.completionPeriod.unit}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer */}
          <footer className="bg-slate-900/80 backdrop-blur-xl border-t-2 border-blue-500/30 mt-20">
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold">Sales Agent AI</div>
                    <div className="text-slate-400 text-sm">
                      Designed for fast, bidder‑friendly tender discovery
                    </div>
                  </div>
                </div>
                <div className="text-slate-400 text-sm font-semibold">
                  © 2024 B2B Tender Management System. All rights reserved.
                </div>
              </div>
            </div>
          </footer>
        </div>

        {/* Local animation styles */}
        <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-20px) translateX(10px);
          }
          66% {
            transform: translateY(-10px) translateX(-10px);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-15px) translateX(-15px);
          }
          66% {
            transform: translateY(-25px) translateX(5px);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(15px);
          }
        }

        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes fade-out {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.95);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            transform: scale(0);
          }
          to {
            transform: scale(1);
          }
        }

        @keyframes pulse-once {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 12s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        .animate-fade-out {
          animation: fade-out 0.3s ease-out forwards;
        }
        .animate-slide-down {
          animation: slide-down 0.5s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.7s ease-out;
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.4s ease-out;
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        .animate-pulse-once {
          animation: pulse-once 0.5s ease-out;
        }

        .bg-grid-pattern {
          background-image: linear-gradient(
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px
            );
          background-size: 50px 50px;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
      </div>
    </>
  );
};

export default SalesAgentApp;
