"use client";
import React, { useState, useEffect } from 'react';
import {
  DollarSign, Calculator, TrendingUp, Percent, Target, Shield, Clock,
  Activity, Download, Send, Filter, BarChart3, PieChart, GitCompare,
  Package, Truck, TestTube, Award, CheckCircle, AlertCircle, FileText,
  Building2, MapPin, Home, Factory, PaintBucket, Layers, Brush, Palette,
  Zap, Cpu, Database, ChevronRight, ChevronDown, ChevronUp, Thermometer,
  Gauge, RefreshCw, Search, Users, Wrench, Calendar, Tag, Star,
  TrendingDown, Scale, Wallet, CreditCard, Receipt, Clipboard,
  BarChart2, LineChart, Grid, List, Eye, EyeOff, ShieldAlert,
  Printer, Share2, Mail
} from "lucide-react";
import Navbar from "@/components/Navbar";

const PricingAgentPage = () => {
  const [pricingData, setPricingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [notification, setNotification] = useState(null);
  const [profitMargin, setProfitMargin] = useState(25);
  const [discountRate, setDiscountRate] = useState(15);
  const [expandedProduct, setExpandedProduct] = useState(null);
  const [selectedAlternatives, setSelectedAlternatives] = useState({});
  const [showAllOptions, setShowAllOptions] = useState(false);
  const [pulseEffect, setPulseEffect] = useState(false);
  const [generatingReport, setGeneratingReport] = useState(false);
  const [sendingToOrchestrator, setSendingToOrchestrator] = useState(false);

  // Service pricing database
  const servicePricingDatabase = [
    { code: "SVC-001", name: "Surface Preparation", type: "Preparation", basePrice: 35, unit: "sq.ft", requirements: "Cleaning, sanding, crack filling" },
    { code: "SVC-002", name: "Primer Application", type: "Application", basePrice: 25, unit: "sq.ft", requirements: "Professional primer application" },
    { code: "SVC-003", name: "Paint Application (Interior)", type: "Application", basePrice: 40, unit: "sq.ft", requirements: "2 coats, professional finish" },
    { code: "SVC-004", name: "Paint Application (Exterior)", type: "Application", basePrice: 55, unit: "sq.ft", requirements: "Weather-resistant application" },
    { code: "SVC-005", name: "Quality Supervision", type: "Supervision", basePrice: 5000, unit: "day", requirements: "Certified supervisor" },
    { code: "SVC-006", name: "Material Transportation", type: "Logistics", basePrice: 7500, unit: "trip", requirements: "Insured transportation" },
    { code: "SVC-007", name: "Site Cleanup", type: "Cleanup", basePrice: 15000, unit: "project", requirements: "Eco-friendly disposal" },
    { code: "SVC-008", name: "Final Inspection", type: "Inspection", basePrice: 20000, unit: "phase", requirements: "Third-party certification" },
  ];

  // Test pricing database
  const testPricingDatabase = [
    { code: "TEST-001", name: "Adhesion Test", type: "Quality", basePrice: 2500, requirements: "ASTM D3359 standard" },
    { code: "TEST-002", name: "VOC Analysis", type: "Environmental", basePrice: 15000, requirements: "EPA Method 24" },
    { code: "TEST-003", name: "Color Fastness", type: "Quality", basePrice: 8000, requirements: "ISO 105-B02" },
    { code: "TEST-004", name: "Water Resistance", type: "Durability", basePrice: 12000, requirements: "ISO 2812 standard" },
  ];

  useEffect(() => {
    loadPricingData();
  }, []);

  const loadPricingData = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/pricing');
      const result = await response.json();

      if (result.success && result.data) {
        setPricingData(result.data);

        // Initialize selected alternatives with top 1 matches
        const initialSelections = {};
        result.data.allMatches?.forEach(match => {
          initialSelections[match.rfpProduct] = match.top3Matches[0]; // Default to top 1
        });
        setSelectedAlternatives(initialSelections);
      }
    } catch (error) {
      console.error("Error loading pricing data:", error);
      showNotification("error", "Failed to load pricing data");

      // Load demo data if no data from API
      loadDemoData();
    }
    setLoading(false);
  };

  const loadDemoData = () => {
    const demoData = {
      tenderId: "AP/TND/2024/75042",
      tenderTitle: "Supply and Application of Paints for Commercial Complex - Bangalore",
      totalArea: 75000,
      totalProducts: 4,
      projectType: "Commercial",
      location: "Bangalore",
      allMatches: [
        {
          rfpProduct: "Premium Interior Emulsion",
          category: "Interior Emulsion",
          quality: "Premium",
          top3Matches: [
            {
              rank: 1,
              sku: "AP-IE-001",
              name: "Asian Paints Royale Luxury Emulsion",
              category: "Interior Emulsion",
              type: "Premium Interior",
              specifications: { coverage: "120 sq ft/L", finish: "Silk Matte", durability: "5 years" },
              price: "₹ 850/L",
              matchScore: 95,
              compliance: { percentage: 100, matched: ["ISO 9001:2015", "GreenPro Certified"] },
              coverage: 120,
              quantity: 625,
              estimatedCost: 531250,
              stock: 15000,
              bestFor: ["Living Rooms", "Bedrooms", "Offices"]
            },
            {
              rank: 2,
              sku: "AP-IE-002",
              name: "Asian Paints Tractor Emulsion",
              category: "Interior Emulsion",
              type: "Economy Interior",
              specifications: { coverage: "140 sq ft/L", finish: "Matte", durability: "3 years" },
              price: "₹ 320/L",
              matchScore: 75,
              compliance: { percentage: 60, matched: ["ISO 9001:2015"] },
              coverage: 140,
              quantity: 536,
              estimatedCost: 171520,
              stock: 25000,
              bestFor: ["Commercial Spaces", "Rental Properties"]
            },
            {
              rank: 3,
              sku: "AP-PR-001",
              name: "Asian Paints Royale Luxury Primer",
              category: "Primer",
              type: "Premium Primer",
              specifications: { coverage: "200 sq ft/L", finish: "Sealer", application: "Interior/Exterior" },
              price: "₹ 550/L",
              matchScore: 65,
              compliance: { percentage: 80, matched: ["ISO 9001:2015", "Low VOC"] },
              coverage: 200,
              quantity: 375,
              estimatedCost: 206250,
              stock: 10000,
              bestFor: ["New Plaster", "Stained Walls"]
            }
          ]
        },
        {
          rfpProduct: "Premium Exterior Coating",
          category: "Exterior Coating",
          quality: "Premium",
          top3Matches: [
            {
              rank: 1,
              sku: "AP-EE-001",
              name: "Asian Paints Apex Ultima Weatherproof Exterior",
              category: "Exterior Coating",
              type: "Premium Exterior",
              specifications: { coverage: "100 sq ft/L", weatherResistance: "UV Protection", durability: "7 years" },
              price: "₹ 950/L",
              matchScore: 92,
              compliance: { percentage: 95, matched: ["ISO 9001:2015", "IS 5411"] },
              coverage: 100,
              quantity: 750,
              estimatedCost: 712500,
              stock: 12000,
              bestFor: ["Building Facades", "Compound Walls"]
            },
            {
              rank: 2,
              sku: "AP-EE-002",
              name: "Asian Paints Ace Exterior Emulsion",
              category: "Exterior Coating",
              type: "Economy Exterior",
              specifications: { coverage: "110 sq ft/L", weatherResistance: "Basic", durability: "4 years" },
              price: "₹ 450/L",
              matchScore: 80,
              compliance: { percentage: 70, matched: ["ISO 9001:2015"] },
              coverage: 110,
              quantity: 682,
              estimatedCost: 306900,
              stock: 18000,
              bestFor: ["Small Houses", "Budget Projects"]
            },
            {
              rank: 3,
              sku: "AP-WP-001",
              name: "Asian Paints SmartCare Waterproofing Coating",
              category: "Waterproofing",
              type: "Elastomeric Coating",
              specifications: { coverage: "50 sq ft/L", waterproofGrade: "IPX8", durability: "10 years" },
              price: "₹ 1200/L",
              matchScore: 70,
              compliance: { percentage: 85, matched: ["ISO 9001:2015", "IS 1542"] },
              coverage: 50,
              quantity: 1500,
              estimatedCost: 1800000,
              stock: 8000,
              bestFor: ["Roofs", "Bathrooms", "Basements"]
            }
          ]
        },
        {
          rfpProduct: "Primer",
          category: "Primer",
          quality: "Premium",
          top3Matches: [
            {
              rank: 1,
              sku: "AP-PR-001",
              name: "Asian Paints Royale Luxury Primer",
              category: "Primer",
              type: "Premium Primer",
              specifications: { coverage: "200 sq ft/L", finish: "Sealer", application: "Interior/Exterior" },
              price: "₹ 550/L",
              matchScore: 90,
              compliance: { percentage: 95, matched: ["ISO 9001:2015", "Low VOC"] },
              coverage: 200,
              quantity: 375,
              estimatedCost: 206250,
              stock: 10000,
              bestFor: ["New Plaster", "Stained Walls"]
            },
            {
              rank: 2,
              sku: "AP-IE-001",
              name: "Asian Paints Royale Luxury Emulsion",
              category: "Interior Emulsion",
              type: "Premium Interior",
              specifications: { coverage: "120 sq ft/L", finish: "Silk Matte", durability: "5 years" },
              price: "₹ 850/L",
              matchScore: 70,
              compliance: { percentage: 100, matched: ["ISO 9001:2015", "GreenPro Certified"] },
              coverage: 120,
              quantity: 625,
              estimatedCost: 531250,
              stock: 15000,
              bestFor: ["Living Rooms", "Bedrooms", "Offices"]
            },
            {
              rank: 3,
              sku: "AP-EE-001",
              name: "Asian Paints Apex Ultima Weatherproof Exterior",
              category: "Exterior Coating",
              type: "Premium Exterior",
              specifications: { coverage: "100 sq ft/L", weatherResistance: "UV Protection", durability: "7 years" },
              price: "₹ 950/L",
              matchScore: 60,
              compliance: { percentage: 95, matched: ["ISO 9001:2015", "IS 5411"] },
              coverage: 100,
              quantity: 750,
              estimatedCost: 712500,
              stock: 12000,
              bestFor: ["Building Facades", "Compound Walls"]
            }
          ]
        }
      ],
      billOfMaterials: {
        totalQuantity: 2350,
        totalMaterialCost: 3700000,
        products: [
          {
            rfpProduct: "Premium Interior Emulsion",
            selectedSku: "AP-IE-001",
            quantity: 625,
            unitPrice: "₹ 850/L",
            totalCost: 531250,
            matchScore: 95
          },
          {
            rfpProduct: "Premium Exterior Coating",
            selectedSku: "AP-EE-001",
            quantity: 750,
            unitPrice: "₹ 950/L",
            totalCost: 712500,
            matchScore: 92
          },
          {
            rfpProduct: "Primer",
            selectedSku: "AP-PR-001",
            quantity: 375,
            unitPrice: "₹ 550/L",
            totalCost: 206250,
            matchScore: 90
          }
        ]
      }
    };

    setPricingData(demoData);
    const initialSelections = {};
    demoData.allMatches?.forEach(match => {
      initialSelections[match.rfpProduct] = match.top3Matches[0];
    });
    setSelectedAlternatives(initialSelections);
  };

  // =================== QUICK ACTIONS FUNCTIONS ===================

  // Add this function to your PricingAgentPage component
  // Update the savePricingToDatabase function
  const savePricingToDatabase = async () => {
    try {
      const finalPrice = calculateFinalPrice();
      const totalArea = pricingData.totalArea || 1;
      const pricePerSqft = finalPrice / totalArea;

      // Get competitiveness
      const comp = analyzeCompetitiveness();

      // Prepare VERY SIMPLE payload
      const pricingPayload = {
        bid_id: "BID" + (Math.random()*1000).toFixed(0), 
        tender_id: pricingData.tenderId,
        tender_name: pricingData.tenderTitle,
        price: finalPrice,
        total_area: totalArea,
        // price_per_sqft will be calculated automatically

        cost_breakdown: {
          materials: calculateTotalMaterialCost(),
          services: calculateServiceCosts().reduce((sum, svc) => sum + svc.total, 0),
          tests: testPricingDatabase.slice(0, 2).reduce((sum, test) => sum + test.basePrice, 0),
          direct_cost: calculateTotalDirectCost(),
          profit_margin: profitMargin,
          discount_rate: discountRate
        },

        selected_products: Object.entries(selectedAlternatives).map(([rfpProduct, product]) => ({
          rfp_product: rfpProduct,
          sku: product.sku,
          product_name: product.name,
          quantity: product.quantity,
          unit_price: product.price,
          total_cost: product.estimatedCost,
          match_score: product.matchScore,
          selected_from: `Option ${product.rank}`
        })),

        competitiveness: {
          level: comp.level,
          score: comp.score,
          color: comp.color
        },

        project_type: pricingData.projectType,
        location: pricingData.location,
        notes: 'Generated by Pricing Agent AI'
      };

      console.log('📤 Sending to API:', JSON.stringify(pricingPayload, null, 2));

      const response = await fetch('/api/pricing/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pricingPayload)
      });

      const result = await response.json();
      console.log('📥 API Response:', result);

      if (result.success) {
        showNotification("success", `Pricing saved! Bid ID: ${result.data.bid_id}`);
        return result.data;
      } else {
        throw new Error(result.error || result.message || 'Failed to save pricing');
      }

    } catch (error) {
      console.error('❌ Error saving pricing:', error);
      showNotification("error", `Failed to save: ${error.message}`);
      throw error;
    }
  };



  const handleSendToMainOrchestrator = async () => {
    if (!pricingData) {
      showNotification("error", "No pricing data available to send");
      return;
    }

    setSendingToOrchestrator(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Prepare data for main orchestrator
      const orchestratorPayload = {
        tenderId: pricingData.tenderId,
        tenderTitle: pricingData.tenderTitle,
        timestamp: new Date().toISOString(),
        source: "pricing-agent",

        // Selected products with alternatives considered
        selectedProducts: Object.entries(selectedAlternatives).map(([rfpProduct, product]) => ({
          rfpProduct,
          sku: product.sku,
          name: product.name,
          quantity: product.quantity,
          unitPrice: product.price,
          totalCost: product.estimatedCost,
          matchScore: product.matchScore,
          selectedFrom: `Option ${product.rank} of 3`
        })),

        // Pricing breakdown
        pricingBreakdown: {
          materialCost: calculateTotalMaterialCost(),
          serviceCost: calculateServiceCosts().reduce((sum, svc) => sum + svc.total, 0),
          testCost: testPricingDatabase.slice(0, 2).reduce((sum, test) => sum + test.basePrice, 0),
          totalDirectCost: calculateTotalDirectCost(),
          profitMargin: profitMargin,
          discountRate: discountRate,
          finalPrice: calculateFinalPrice()
        },

        // Summary
        summary: {
          totalProducts: pricingData.allMatches?.length || 0,
          totalArea: pricingData.totalArea || 0,
          pricePerSqFt: calculateFinalPrice() / (pricingData.totalArea || 1),
          competitiveness: analyzeCompetitiveness()
        }
      };

      // In a real app, you would send this to the main orchestrator API
      console.log("Sending to Main Orchestrator:", orchestratorPayload);

      showNotification("success", "Pricing data sent to Main Orchestrator successfully!");

      // Log the action
      console.log(`[${new Date().toISOString()}] Pricing data sent to Main Orchestrator for tender ${pricingData.tenderId}`);

      // You could also navigate to a confirmation page or show a modal
      // window.location.href = `/orchestrator-confirmation?tenderId=${pricingData.tenderId}`;

    } catch (error) {
      console.error("Error sending to Main Orchestrator:", error);
      showNotification("error", "Failed to send data to Main Orchestrator");
    } finally {
      setSendingToOrchestrator(false);
    }
  };

  const handleExportPricingReport = async () => {
    if (!pricingData) {
      showNotification("error", "No pricing data available to export");
      return;
    }

    setGeneratingReport(true);

    try {
      // Generate comprehensive report
      const reportData = {
        meta: {
          title: "Asian Paints RFP Pricing Report",
          generatedAt: new Date().toISOString(),
          tenderId: pricingData.tenderId,
          version: "1.0"
        },

        projectDetails: {
          title: pricingData.tenderTitle,
          location: pricingData.location,
          projectType: pricingData.projectType,
          totalArea: pricingData.totalArea,
          totalProducts: pricingData.totalProducts
        },

        selectedProducts: Object.entries(selectedAlternatives).map(([rfpProduct, product]) => ({
          rfpProduct,
          selectedOption: {
            rank: product.rank,
            sku: product.sku,
            name: product.name,
            specifications: product.specifications,
            price: product.price,
            quantity: product.quantity,
            totalCost: product.estimatedCost,
            matchScore: product.matchScore,
            compliance: product.compliance
          },
          // Include all alternatives for reference
          allAlternatives: pricingData.allMatches?.find(m => m.rfpProduct === rfpProduct)?.top3Matches || []
        })),

        costBreakdown: {
          materials: {
            total: calculateTotalMaterialCost(),
            items: Object.entries(selectedAlternatives).map(([rfpProduct, product]) => ({
              product: rfpProduct,
              sku: product.sku,
              quantity: product.quantity,
              unitPrice: product.price,
              total: product.estimatedCost
            }))
          },
          services: {
            total: calculateServiceCosts().reduce((sum, svc) => sum + svc.total, 0),
            items: calculateServiceCosts().map(svc => ({
              service: svc.service.name,
              quantity: svc.quantity,
              unit: svc.service.unit,
              rate: svc.service.basePrice,
              total: svc.total
            }))
          },
          tests: {
            total: testPricingDatabase.slice(0, 2).reduce((sum, test) => sum + test.basePrice, 0),
            items: testPricingDatabase.slice(0, 2).map(test => ({
              test: test.name,
              code: test.code,
              cost: test.basePrice
            }))
          },
          pricingParameters: {
            profitMargin: profitMargin,
            discountRate: discountRate,
            finalPrice: calculateFinalPrice(),
            pricePerSqFt: calculateFinalPrice() / (pricingData.totalArea || 1)
          }
        },

        // Bill of Materials
        billOfMaterials: {
          totalQuantity: Object.values(selectedAlternatives).reduce((sum, p) => sum + p.quantity, 0),
          totalCost: calculateTotalMaterialCost(),
          items: Object.entries(selectedAlternatives).map(([rfpProduct, product]) => ({
            item: rfpProduct,
            sku: product.sku,
            quantity: product.quantity,
            unit: product.price,
            total: product.estimatedCost,
            status: product.matchScore >= 90 ? "Perfect Match" :
              product.matchScore >= 70 ? "Good Match" : "Review Needed"
          }))
        },

        // Recommendations
        recommendations: {
          bestValue: findBestValueOption(),
          costSavings: calculatePotentialSavings(),
          riskAssessment: assessRisk()
        }
      };

      // Convert to JSON and create download
      const dataStr = JSON.stringify(reportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);

      const link = document.createElement('a');
      link.href = url;
      link.download = `Pricing_Report_${pricingData.tenderId}_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showNotification("success", "Pricing report exported successfully!");

    } catch (error) {
      console.error("Error exporting report:", error);
      showNotification("error", "Failed to export pricing report");
    } finally {
      setGeneratingReport(false);
    }
  };

  const handleGenerateCostAnalysis = () => {
    if (!pricingData) {
      showNotification("error", "No pricing data available for analysis");
      return;
    }

    // Create cost analysis modal or page
    const analysis = {
      costDistribution: calculateCostDistribution(),
      savingsOpportunities: findSavingsOpportunities(),
      competitiveAnalysis: analyzeCompetitiveness(),
      riskFactors: identifyRiskFactors(),
      recommendations: generateRecommendations()
    };

    // Show analysis in a modal or alert
    const analysisStr = `
Cost Analysis Report:
=====================

Total Direct Cost: ${formatCurrency(calculateTotalDirectCost())}
Final Price: ${formatCurrency(calculateFinalPrice())}
Price per sq.ft: ${formatCurrency(calculateFinalPrice() / (pricingData.totalArea || 1))}

Cost Distribution:
- Materials: ${((calculateTotalMaterialCost() / calculateTotalDirectCost()) * 100).toFixed(1)}%
- Services: ${((calculateServiceCosts().reduce((sum, svc) => sum + svc.total, 0) / calculateTotalDirectCost()) * 100).toFixed(1)}%
- Tests: ${((testPricingDatabase.slice(0, 2).reduce((sum, test) => sum + test.basePrice, 0) / calculateTotalDirectCost()) * 100).toFixed(1)}%

Potential Savings: ${formatCurrency(calculatePotentialSavings())}
Competitiveness: ${analysis.competitiveAnalysis.level}

Top Recommendation: ${analysis.recommendations[0]}
`;

    // Show in alert for now (in real app, use a modal)
    alert(analysisStr);

    // You could also open a new analysis page
    // window.open(`/cost-analysis?tenderId=${pricingData.tenderId}`, '_blank');

    showNotification("info", "Cost analysis generated successfully!");
  };

  // =================== HELPER FUNCTIONS ===================

  const calculateFinalPricing = async () => {
    if (!pricingData) {
      showNotification("error", "No pricing data available");
      return;
    }

    setCalculating(true);
    setPulseEffect(true);

    try {
      // Add a small delay for UX feedback
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Save to database
      const savedPricing = await savePricingToDatabase();

      if (savedPricing) {
        showNotification("success", `Pricing calculated and saved! Bid ID: ${savedPricing.bid_id}`);

        // Update the pricing data with bid ID
        setPricingData(prev => ({
          ...prev,
          bidId: savedPricing.bid_id,
          savedAt: new Date().toISOString(),
          savedBidId: savedPricing.bid_id  // Store for reference
        }));

        // Log the saved details
        console.log(`
✅ Pricing Calculated & Saved to Database:
Bid ID: ${savedPricing.bid_id}
Tender ID: ${pricingData.tenderId}
Final Price: ${formatCurrency(calculateFinalPrice())}
Profit Margin: ${profitMargin}%
B2B Discount: ${discountRate}%
Direct Cost: ${formatCurrency(calculateTotalDirectCost())}
Price per sq.ft: ${formatCurrency(calculateFinalPrice() / (pricingData.totalArea || 1))}
      `);
      } else {
        showNotification("warning", "Pricing calculated but failed to save to database");
      }

    } catch (error) {
      console.error('Error in calculateFinalPricing:', error);
      showNotification("error", "Failed to calculate and save pricing");

      // Still show the calculation even if save fails
      const summary = `
Final Pricing Calculated (Not Saved):
Total Direct Cost: ${formatCurrency(calculateTotalDirectCost())}
Final Price: ${formatCurrency(calculateFinalPrice())}
Profit Margin: ${profitMargin}%
B2B Discount: ${discountRate}%
    `;
      console.log(summary);

    } finally {
      setCalculating(false);
      setPulseEffect(false);
    }
  };
  const calculateTotalMaterialCost = () => {
    if (!pricingData || !selectedAlternatives) return 0;

    return Object.values(selectedAlternatives).reduce(
      (total, product) => total + (product.estimatedCost || 0), 0
    );
  };

  const calculateServiceCosts = () => {
    const totalArea = pricingData?.totalArea || 0;
    const internalArea = totalArea * 0.6;
    const externalArea = totalArea * 0.4;

    return [
      { service: servicePricingDatabase[0], quantity: totalArea, total: totalArea * servicePricingDatabase[0].basePrice },
      { service: servicePricingDatabase[2], quantity: internalArea, total: internalArea * servicePricingDatabase[2].basePrice },
      { service: servicePricingDatabase[3], quantity: externalArea, total: externalArea * servicePricingDatabase[3].basePrice },
      { service: servicePricingDatabase[5], quantity: 3, total: 3 * servicePricingDatabase[5].basePrice },
      { service: servicePricingDatabase[6], quantity: 1, total: servicePricingDatabase[6].basePrice },
    ];
  };

  const calculateTotalDirectCost = () => {
    const materialCost = calculateTotalMaterialCost();
    const serviceCost = calculateServiceCosts().reduce((sum, svc) => sum + svc.total, 0);
    const testCost = testPricingDatabase.slice(0, 2).reduce((sum, test) => sum + test.basePrice, 0);
    return materialCost + serviceCost + testCost;
  };

  const calculateFinalPrice = () => {
    const directCost = calculateTotalDirectCost();
    const profit = (directCost * profitMargin) / 100;
    const priceBeforeDiscount = directCost + profit;
    const discount = (priceBeforeDiscount * discountRate) / 100;
    return priceBeforeDiscount - discount;
  };

  const calculatePotentialSavings = () => {
    if (!pricingData?.allMatches) return 0;

    let totalSavings = 0;
    pricingData.allMatches.forEach(match => {
      const top1 = match.top3Matches[0];
      const selected = selectedAlternatives[match.rfpProduct];
      if (selected.estimatedCost < top1.estimatedCost) {
        totalSavings += (top1.estimatedCost - selected.estimatedCost);
      }
    });
    return totalSavings;
  };

  const analyzeCompetitiveness = () => {
    const pricePerSqFt = calculateFinalPrice() / (pricingData?.totalArea || 1);
    const marketAverage = 220; // Average market price per sq.ft

    if (pricePerSqFt <= marketAverage * 0.9) {
      return { level: "Highly Competitive", color: "text-emerald-400", score: 90 };
    } else if (pricePerSqFt <= marketAverage) {
      return { level: "Competitive", color: "text-blue-400", score: 75 };
    } else if (pricePerSqFt <= marketAverage * 1.1) {
      return { level: "Moderate", color: "text-yellow-400", score: 60 };
    } else {
      return { level: "Less Competitive", color: "text-red-400", score: 40 };
    }
  };

  const findBestValueOption = () => {
    if (!pricingData?.allMatches) return null;

    let bestValue = null;
    let bestScore = -1;

    pricingData.allMatches.forEach(match => {
      match.top3Matches.forEach(option => {
        // Simple value score: matchScore / (price per unit)
        const priceMatch = option.price.match(/₹\s*([\d,]+)/);
        const priceValue = priceMatch ? parseFloat(priceMatch[1].replace(/,/g, '')) : 0;
        const valueScore = option.matchScore / priceValue;

        if (valueScore > bestScore) {
          bestScore = valueScore;
          bestValue = { product: match.rfpProduct, option: option.sku, score: valueScore };
        }
      });
    });

    return bestValue;
  };

  const selectAlternative = (rfpProduct, alternative) => {
    setSelectedAlternatives(prev => ({
      ...prev,
      [rfpProduct]: alternative
    }));

    showNotification("info", `Selected ${alternative.name} for ${rfpProduct}`);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const calculateSavings = (original, alternative) => {
    return original.estimatedCost - alternative.estimatedCost;
  };

  const getSavingsPercentage = (original, alternative) => {
    return ((original.estimatedCost - alternative.estimatedCost) / original.estimatedCost * 100).toFixed(1);
  };

  // =================== RENDER FUNCTIONS ===================

  const renderProductComparison = () => {
    if (!pricingData?.allMatches) return null;

    return pricingData.allMatches.map((match, index) => {
      const original = match.top3Matches[0];
      const selected = selectedAlternatives[match.rfpProduct];
      const savings = calculateSavings(original, selected);
      const savingsPercent = getSavingsPercentage(original, selected);

      return (
        <div key={index} className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white">{match.rfpProduct}</h3>
              <p className="text-slate-400 text-sm">{match.category} • {match.quality}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${savings > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                {savings > 0 ? `Save ${formatCurrency(savings)}` : `+${formatCurrency(-savings)}`}
              </span>
              <button
                onClick={() => setExpandedProduct(expandedProduct === index ? null : index)}
                className="flex items-center gap-2 px-3 py-1 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
              >
                {expandedProduct === index ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    Hide Options
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    View All 3 Options
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Selected Alternative */}
          <div className="mb-4 p-4 bg-gradient-to-r from-emerald-900/30 to-emerald-800/20 rounded-xl border-2 border-emerald-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/20 rounded-lg">
                  <Award className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="font-bold text-white flex items-center gap-2">
                    {selected.sku}
                    <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded">
                      SELECTED
                    </span>
                  </div>
                  <div className="text-slate-300 text-sm">{selected.name}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-emerald-400">{formatCurrency(selected.estimatedCost)}</div>
                <div className="text-sm text-slate-400">
                  {selected.quantity} units • {selected.price}
                </div>
              </div>
            </div>
          </div>

          {/* All 3 Options (Collapsible) */}
          {expandedProduct === index && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 animate-fade-in-up">
              {match.top3Matches.map((alternative, altIndex) => {
                const isSelected = selected.sku === alternative.sku;
                const savings = calculateSavings(original, alternative);
                const savingsPercent = getSavingsPercentage(original, alternative);

                return (
                  <div
                    key={altIndex}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${isSelected
                      ? 'bg-emerald-900/30 border-emerald-500/50 shadow-lg shadow-emerald-500/20'
                      : 'bg-slate-800/30 border-slate-700/50 hover:border-slate-600'
                      }`}
                    onClick={() => selectAlternative(match.rfpProduct, alternative)}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs font-bold px-2 py-1 rounded ${altIndex === 0
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : altIndex === 1
                              ? 'bg-yellow-500/20 text-yellow-300'
                              : 'bg-red-500/20 text-red-300'
                            }`}>
                            Rank #{alternative.rank}
                          </span>
                          <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                            {alternative.matchScore}% Match
                          </span>
                        </div>
                        <div className="font-bold text-white text-sm">{alternative.sku}</div>
                        <div className="text-slate-400 text-xs line-clamp-2">{alternative.name}</div>
                      </div>
                      {isSelected && (
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <div className="text-slate-400">Price</div>
                          <div className="text-white font-bold">{alternative.price}</div>
                        </div>
                        <div>
                          <div className="text-slate-400">Qty</div>
                          <div className="text-white font-bold">{alternative.quantity}</div>
                        </div>
                        <div>
                          <div className="text-slate-400">Total</div>
                          <div className="text-emerald-400 font-bold">{formatCurrency(alternative.estimatedCost)}</div>
                        </div>
                        <div>
                          <div className="text-slate-400">Stock</div>
                          <div className="text-white font-bold">{alternative.stock?.toLocaleString() || 'N/A'}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
                        <div className="text-xs text-slate-400">
                          {savings > 0 ? (
                            <span className="text-emerald-400">Save {formatCurrency(savings)}</span>
                          ) : savings < 0 ? (
                            <span className="text-red-400">+{formatCurrency(-savings)}</span>
                          ) : (
                            <span className="text-slate-400">Same price</span>
                          )}
                        </div>
                        {!isSelected && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              selectAlternative(match.rfpProduct, alternative);
                            }}
                            className="text-xs bg-slate-700 hover:bg-slate-600 text-white px-3 py-1 rounded"
                          >
                            Select
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Specifications Comparison */}
          {expandedProduct === index && (
            <div className="bg-slate-900/50 rounded-xl p-4 mb-4">
              <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                <GitCompare className="w-4 h-4 text-blue-400" />
                Specifications Comparison
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-800/50">
                      <th className="py-2 px-3 text-left text-slate-300">Specification</th>
                      {match.top3Matches.map((alt, idx) => (
                        <th key={idx} className={`py-2 px-3 text-left ${idx === 0 ? 'text-emerald-300' :
                          idx === 1 ? 'text-yellow-300' : 'text-red-300'
                          }`}>
                          Option {idx + 1}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(match.top3Matches[0].specifications).slice(0, 3).map(([key, value], specIdx) => (
                      <tr key={specIdx} className="border-b border-slate-800/30">
                        <td className="py-2 px-3 text-slate-400 capitalize">{key}</td>
                        {match.top3Matches.map((alt, idx) => (
                          <td key={idx} className="py-2 px-3 text-white">
                            {alt.specifications[key] || 'N/A'}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr>
                      <td className="py-2 px-3 text-slate-400">Compliance</td>
                      {match.top3Matches.map((alt, idx) => (
                        <td key={idx} className="py-2 px-3">
                          <span className={`text-xs px-2 py-1 rounded-full ${alt.compliance.percentage >= 80
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : alt.compliance.percentage >= 60
                              ? 'bg-yellow-500/20 text-yellow-300'
                              : 'bg-red-500/20 text-red-300'
                            }`}>
                            {Math.round(alt.compliance.percentage)}%
                          </span>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      );
    });
  };

  const renderBillOfMaterials = () => {
    if (!pricingData) return null;

    const materialCost = calculateTotalMaterialCost();
    const services = calculateServiceCosts();
    const serviceCost = services.reduce((sum, svc) => sum + svc.total, 0);
    const testCost = testPricingDatabase.slice(0, 2).reduce((sum, test) => sum + test.basePrice, 0);
    const directCost = materialCost + serviceCost + testCost;
    const profit = (directCost * profitMargin) / 100;
    const priceBeforeDiscount = directCost + profit;
    const discount = (priceBeforeDiscount * discountRate) / 100;
    const finalPrice = priceBeforeDiscount - discount;

    return (
      <div className="space-y-6">
        {/* Material Costs Summary */}
        <div className="bg-slate-900/50 rounded-xl p-6">
          <h3 className="text-xl font-black text-white mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-400" />
            Bill of Materials - Selected Products
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800">
                  <th className="py-3 px-4 text-left text-sm font-bold text-slate-300">RFP Item</th>
                  <th className="py-3 px-4 text-left text-sm font-bold text-slate-300">Selected SKU</th>
                  <th className="py-3 px-4 text-left text-sm font-bold text-slate-300">Spec Match</th>
                  <th className="py-3 px-4 text-left text-sm font-bold text-slate-300">Quantity</th>
                  <th className="py-3 px-4 text-left text-sm font-bold text-slate-300">Unit Price</th>
                  <th className="py-3 px-4 text-left text-sm font-bold text-slate-300">Total Cost</th>
                  <th className="py-3 px-4 text-left text-sm font-bold text-slate-300">Status</th>
                </tr>
              </thead>
              <tbody>
                {pricingData.allMatches?.map((match, idx) => {
                  const selected = selectedAlternatives[match.rfpProduct];
                  return (
                    <tr key={idx} className="border-b border-slate-800/30 hover:bg-slate-800/30">
                      <td className="py-3 px-4">
                        <div className="font-medium text-white">{match.rfpProduct}</div>
                        <div className="text-xs text-slate-400">{match.category}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-emerald-300">{selected.sku}</div>
                        <div className="text-xs text-slate-400 line-clamp-1">{selected.name}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <div className="w-20 bg-slate-800 rounded-full h-2 mr-3">
                            <div
                              className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-2 rounded-full"
                              style={{ width: `${selected.matchScore}%` }}
                            ></div>
                          </div>
                          <span className="font-bold text-white">{selected.matchScore}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-center">
                          <div className="font-bold text-white">{selected.quantity}</div>
                          <div className="text-xs text-slate-400">units</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-white">{selected.price}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-emerald-400">
                          {formatCurrency(selected.estimatedCost)}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${selected.matchScore >= 90
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : selected.matchScore >= 70
                            ? 'bg-yellow-500/20 text-yellow-300'
                            : 'bg-red-500/20 text-red-300'
                          }`}>
                          {selected.matchScore >= 90 ? 'Perfect Match' :
                            selected.matchScore >= 70 ? 'Good Match' : 'Review Needed'}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {/* Material Cost Total */}
                <tr className="bg-slate-800/50">
                  <td colSpan="5" className="py-3 px-4 text-right font-bold text-white">
                    TOTAL MATERIAL COST:
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-emerald-400 text-lg">
                      {formatCurrency(materialCost)}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold">
                      CONFIRMED
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Services & Additional Costs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/50 rounded-xl p-6">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-400" />
              Service Costs
            </h4>
            <div className="space-y-3">
              {services.map((svc, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg">
                  <div>
                    <div className="text-white text-sm">{svc.service.name}</div>
                    <div className="text-xs text-slate-400">{svc.quantity} {svc.service.unit}</div>
                  </div>
                  <div className="text-blue-400 font-bold">{formatCurrency(svc.total)}</div>
                </div>
              ))}
              <div className="flex justify-between items-center pt-3 border-t border-slate-700">
                <div className="text-white font-bold">Service Subtotal</div>
                <div className="text-blue-400 font-bold text-lg">{formatCurrency(serviceCost)}</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-6">
            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
              <TestTube className="w-5 h-5 text-purple-400" />
              Quality Tests
            </h4>
            <div className="space-y-3">
              {testPricingDatabase.slice(0, 2).map((test, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg">
                  <div>
                    <div className="text-white text-sm">{test.name}</div>
                    <div className="text-xs text-slate-400">{test.code}</div>
                  </div>
                  <div className="text-purple-400 font-bold">{formatCurrency(test.basePrice)}</div>
                </div>
              ))}
              <div className="flex justify-between items-center pt-3 border-t border-slate-700">
                <div className="text-white font-bold">Tests Subtotal</div>
                <div className="text-purple-400 font-bold text-lg">{formatCurrency(testCost)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Pricing Calculation */}
        <div className="bg-gradient-to-r from-purple-900/20 to-indigo-900/20 rounded-xl p-6 border border-purple-500/20">
          <h4 className="font-bold text-white text-lg mb-4">Final Pricing Calculation</h4>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 text-sm mb-2">Profit Margin (%)</label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={profitMargin}
                  onChange={(e) => setProfitMargin(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500"
                />
                <div className="text-right text-white font-bold">{profitMargin}%</div>
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">B2B Discount (%)</label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  value={discountRate}
                  onChange={(e) => setDiscountRate(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-indigo-500"
                />
                <div className="text-right text-white font-bold">{discountRate}%</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Direct Costs (Materials + Services + Tests):</span>
                <span className="text-white font-bold">{formatCurrency(directCost)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Profit Margin ({profitMargin}%):</span>
                <span className="text-green-400 font-bold">+ {formatCurrency(profit)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Price Before Discount:</span>
                <span className="text-white font-bold">{formatCurrency(priceBeforeDiscount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">B2B Discount ({discountRate}%):</span>
                <span className="text-red-400 font-bold">- {formatCurrency(discount)}</span>
              </div>
              <div className="border-t border-slate-700 pt-3 mt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-white">FINAL PROJECT PRICE:</span>
                  <span className="text-purple-400 text-xl">{formatCurrency(finalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400 mt-1">
                  <span>Price per sq.ft:</span>
                  <span>{formatCurrency(finalPrice / (pricingData.totalArea || 1))}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <>
        {/* <Navbar /> */}
        <div className="pt-24 min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center">
          <div className="text-center">
            <RefreshCw className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
            <div className="text-white text-lg">Loading pricing data from Technical Agent...</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* <Navbar /> */}
      <div className="pt-24 min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden">

        {/* Background Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed"></div>
        </div>

        {notification && (
          <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-xl border-2 transform transition-all duration-500 animate-slide-in-right ${notification.type === "success"
            ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-400/50 text-emerald-100"
            : notification.type === "error"
              ? "bg-gradient-to-r from-red-500/20 to-rose-500/20 border-red-400/50 text-red-100"
              : "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-400/50 text-blue-100"
            }`}>
            <div className="flex items-center gap-3">
              {notification.type === "success" ? <CheckCircle className="w-6 h-6" /> :
                notification.type === "error" ? <AlertCircle className="w-6 h-6" /> :
                  <CheckCircle className="w-6 h-6" />}
              <span className="font-semibold">{notification.message}</span>
            </div>
          </div>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-violet-400">
                  Paint Pricing Agent AI
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Intelligent Pricing Analysis with Alternative Product Options
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-sm text-slate-300">Tender ID</div>
                  <div className="text-white font-bold">{pricingData?.tenderId || '--'}</div>
                </div>
                <button
                  onClick={calculateFinalPricing}
                  disabled={calculating || !pricingData}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-600 text-white rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50"
                >
                  {calculating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="w-5 h-5" />
                      Calculate Final Pricing
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {!pricingData ? (
            <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-12 text-center">
              <DollarSign className="w-20 h-20 text-slate-700 mx-auto mb-6" />
              <h3 className="text-2xl font-black text-white mb-4">No Pricing Data Available</h3>
              <p className="text-slate-400 text-lg">
                Please send data from the Technical Agent to begin pricing analysis
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Project Summary */}
              <div className="bg-gradient-to-r from-purple-900/30 via-indigo-900/30 to-violet-900/30 backdrop-blur-xl rounded-2xl border-2 border-purple-500/30 p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-black text-white mb-2">{pricingData.totalProducts}</div>
                    <div className="text-purple-300 text-sm">Paint Products</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-black text-white mb-2">{pricingData.totalArea?.toLocaleString()}</div>
                    <div className="text-blue-300 text-sm">Total Area (sq.ft)</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-black text-white mb-2">{pricingData.projectType}</div>
                    <div className="text-emerald-300 text-sm">Project Type</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-black text-white mb-2">{pricingData.location}</div>
                    <div className="text-cyan-300 text-sm">Location</div>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left Panel - Product Alternatives */}
                <div className="lg:w-2/3">
                  <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6 mb-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-xl font-black text-white mb-2">
                          Top 3 Product Alternatives Comparison
                        </h2>
                        <p className="text-slate-400 text-sm">
                          Compare all 3 matching options for each RFP requirement
                        </p>
                      </div>
                      <button
                        onClick={() => setShowAllOptions(!showAllOptions)}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
                      >
                        {showAllOptions ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        {showAllOptions ? 'Hide All' : 'Show All'}
                      </button>
                    </div>

                    {showAllOptions ? (
                      <div className="space-y-4">
                        {pricingData.allMatches?.map((match, idx) => (
                          <div key={idx} className="mb-6 last:mb-0">
                            <h3 className="text-lg font-bold text-white mb-4">{match.rfpProduct}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {match.top3Matches.map((alt, altIdx) => (
                                <div key={altIdx} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                                  <div className="flex justify-between items-start mb-3">
                                    <span className={`text-xs font-bold px-2 py-1 rounded ${altIdx === 0
                                      ? 'bg-emerald-500/20 text-emerald-300'
                                      : altIdx === 1
                                        ? 'bg-yellow-500/20 text-yellow-300'
                                        : 'bg-red-500/20 text-red-300'
                                      }`}>
                                      Rank #{alt.rank}
                                    </span>
                                    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                                      {alt.matchScore}% Match
                                    </span>
                                  </div>
                                  <div className="font-bold text-white text-sm mb-1">{alt.sku}</div>
                                  <div className="text-slate-400 text-xs mb-3 line-clamp-2">{alt.name}</div>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-slate-400">Price:</span>
                                      <span className="text-white font-bold">{alt.price}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-slate-400">Qty:</span>
                                      <span className="text-white font-bold">{alt.quantity}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-slate-400">Total:</span>
                                      <span className="text-emerald-400 font-bold">{formatCurrency(alt.estimatedCost)}</span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      renderProductComparison()
                    )}
                  </div>

                  {/* Bill of Materials Section */}
                  {renderBillOfMaterials()}
                </div>

                {/* Right Panel - Summary & Actions */}
                <div className="lg:w-1/3">
                  <div className="sticky top-24 space-y-6">
                    {/* Pricing Parameters */}
                    <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6">
                      <h3 className="text-lg font-black text-white mb-4">Pricing Parameters</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-slate-300 text-sm mb-2">Profit Margin</label>
                          <div className="flex items-center gap-4">
                            <input
                              type="range"
                              min="10"
                              max="50"
                              value={profitMargin}
                              onChange={(e) => setProfitMargin(parseInt(e.target.value))}
                              className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500"
                            />
                            <span className="text-white font-bold w-12 text-right">{profitMargin}%</span>
                          </div>
                        </div>
                        <div>
                          <label className="block text-slate-300 text-sm mb-2">B2B Discount</label>
                          <div className="flex items-center gap-4">
                            <input
                              type="range"
                              min="5"
                              max="30"
                              value={discountRate}
                              onChange={(e) => setDiscountRate(parseInt(e.target.value))}
                              className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-indigo-500"
                            />
                            <span className="text-white font-bold w-12 text-right">{discountRate}%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions - FIXED */}
                    <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6">
                      <h3 className="text-lg font-black text-white mb-4">Quick Actions</h3>
                      <div className="space-y-3">
                        <button
                          onClick={handleSendToMainOrchestrator}
                          disabled={sendingToOrchestrator || !pricingData}
                          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {sendingToOrchestrator ? (
                            <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                            <Send className="w-4 h-4" />
                          )}
                          {sendingToOrchestrator ? 'Sending...' : 'Send to Main Orchestrator'}
                        </button>

                        <button
                          onClick={handleExportPricingReport}
                          disabled={generatingReport || !pricingData}
                          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {generatingReport ? (
                            <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                            <Download className="w-4 h-4" />
                          )}
                          {generatingReport ? 'Generating...' : 'Export Pricing Report'}
                        </button>

                        <button
                          onClick={handleGenerateCostAnalysis}
                          disabled={!pricingData}
                          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <BarChart3 className="w-4 h-4" />
                          Generate Cost Analysis
                        </button>
                      </div>
                    </div>

                    {/* Cost Breakdown Summary */}
                    <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6">
                      <h3 className="text-lg font-black text-white mb-4">Cost Breakdown</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Materials</span>
                          <span className="text-emerald-400 font-bold">
                            {formatCurrency(calculateTotalMaterialCost())}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Services</span>
                          <span className="text-blue-400 font-bold">
                            {formatCurrency(calculateServiceCosts().reduce((sum, svc) => sum + svc.total, 0))}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Tests</span>
                          <span className="text-purple-400 font-bold">
                            {formatCurrency(testPricingDatabase.slice(0, 2).reduce((sum, test) => sum + test.basePrice, 0))}
                          </span>
                        </div>
                        <div className="border-t border-slate-700 pt-3 mt-2">
                          <div className="flex justify-between font-bold">
                            <span className="text-white">Total Direct Cost</span>
                            <span className="text-white">
                              {formatCurrency(calculateTotalDirectCost())}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Competitiveness Analysis */}
                    <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-6">
                      <h3 className="text-lg font-black text-white mb-4">Competitiveness</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">Price per sq.ft</span>
                          <span className="text-white font-bold">
                            {formatCurrency(calculateFinalPrice() / (pricingData?.totalArea || 1))}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">Market Average</span>
                          <span className="text-slate-400">₹ 220/sq.ft</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">Competitiveness</span>
                          <span className={analyzeCompetitiveness().color + " font-bold"}>
                            {analyzeCompetitiveness().level}
                          </span>
                        </div>
                        <div className="mt-4">
                          <div className="text-sm text-slate-400 mb-2">Win Probability</div>
                          <div className="w-full bg-slate-800 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${analyzeCompetitiveness().score}%` }}
                            ></div>
                          </div>
                          <div className="text-right text-sm text-slate-400 mt-1">
                            {analyzeCompetitiveness().score}%
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-20px) translateX(10px); }
          66% { transform: translateY(-10px) translateX(-10px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-15px) translateX(-15px); }
          66% { transform: translateY(-25px) translateX(5px); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-float { animation: float 10s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 12s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
        .line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </>
  );
};

export default PricingAgentPage;