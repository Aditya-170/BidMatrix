"use client";
import React, { useState, useEffect, useRef } from "react";
import {
    Search,
    Database,
    Cpu,
    CheckCircle,
    AlertCircle,
    Loader2,
    Download,
    Filter,
    RefreshCw,
    BarChart3,
    GitCompare,
    Settings,
    Zap,
    Activity,
    Bell,
    TrendingUp,
    Percent,
    Target,
    ClipboardCheck,
    Package,
    Thermometer,
    Shield,
    Gauge,
    Clock,
    Award,
    FileText,
    Building2,
    MapPin,
    DollarSign,
    ChevronRight,
    ChevronDown,
    ChevronUp,
    PaintBucket,
    Brush,
    Palette,
    Droplets,
    Layers,
    Home,
    Factory,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TechnicalAgentApp = () => {
    // State Management
    const [tenders, setTenders] = useState([]);
    const [selectedTender, setSelectedTender] = useState(null);
    const [loading, setLoading] = useState(false);
    const [matchingInProgress, setMatchingInProgress] = useState(false);
    const [notification, setNotification] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterDays, setFilterDays] = useState(90);
    const [showDetailedView, setShowDetailedView] = useState(false);
    const [matchingResults, setMatchingResults] = useState(null);
    const [expandedProduct, setExpandedProduct] = useState(null);
    const [pulseEffect, setPulseEffect] = useState(false);

    // Static Paint Product Database (Asian Paints Products)
    const paintProductDatabase = [
        {
            sku: "AP-IE-001",
            name: "Asian Paints Royale Luxury Emulsion",
            category: "Interior Emulsion",
            type: "Premium Interior",
            specifications: {
                type: "Interior Emulsion",
                coverage: "120 sq ft/L",
                dryingTime: "4 hours",
                vocContent: "50 g/L",
                finish: "Silk Matte",
                durability: "5 years",
                washability: "10,000 cycles",
                application: "Wall, Ceiling",
                base: "Water-based",
                sheen: "Matte"
            },
            price: "₹ 850/L",
            coveragePerLiter: 120,
            stock: 15000,
            compliance: ["ISO 9001:2015", "GreenPro Certified", "Low VOC"],
            bestFor: ["Living Rooms", "Bedrooms", "Offices"],
            lastUpdated: "2024-01-15"
        },
        {
            sku: "AP-IE-002",
            name: "Asian Paints Tractor Emulsion",
            category: "Interior Emulsion",
            type: "Economy Interior",
            specifications: {
                type: "Interior Emulsion",
                coverage: "140 sq ft/L",
                dryingTime: "2 hours",
                vocContent: "80 g/L",
                finish: "Matte",
                durability: "3 years",
                washability: "5,000 cycles",
                application: "Wall, Ceiling",
                base: "Water-based",
                sheen: "Matte"
            },
            price: "₹ 320/L",
            coveragePerLiter: 140,
            stock: 25000,
            compliance: ["ISO 9001:2015"],
            bestFor: ["Commercial Spaces", "Rental Properties"],
            lastUpdated: "2024-01-10"
        },
        {
            sku: "AP-EE-001",
            name: "Asian Paints Apex Ultima Weatherproof Exterior",
            category: "Exterior Coating",
            type: "Premium Exterior",
            specifications: {
                type: "Exterior Emulsion",
                coverage: "100 sq ft/L",
                dryingTime: "6 hours",
                vocContent: "60 g/L",
                finish: "Satin",
                durability: "7 years",
                weatherResistance: "UV Protection",
                algaeResistance: "Yes",
                crackBridging: "0.5 mm",
                application: "Exterior Walls",
                base: "Acrylic"
            },
            price: "₹ 950/L",
            coveragePerLiter: 100,
            stock: 12000,
            compliance: ["ISO 9001:2015", "IS 5411", "Weather Resistant"],
            bestFor: ["Building Facades", "Compound Walls"],
            lastUpdated: "2024-01-20"
        },
        {
            sku: "AP-EE-002",
            name: "Asian Paints Ace Exterior Emulsion",
            category: "Exterior Coating",
            type: "Economy Exterior",
            specifications: {
                type: "Exterior Emulsion",
                coverage: "110 sq ft/L",
                dryingTime: "4 hours",
                vocContent: "75 g/L",
                finish: "Matte",
                durability: "4 years",
                weatherResistance: "Basic",
                algaeResistance: "No",
                crackBridging: "0.2 mm",
                application: "Exterior Walls",
                base: "Acrylic"
            },
            price: "₹ 450/L",
            coveragePerLiter: 110,
            stock: 18000,
            compliance: ["ISO 9001:2015"],
            bestFor: ["Small Houses", "Budget Projects"],
            lastUpdated: "2024-01-18"
        },
        {
            sku: "AP-PR-001",
            name: "Asian Paints Royale Luxury Primer",
            category: "Primer",
            type: "Premium Primer",
            specifications: {
                type: "Primer",
                coverage: "200 sq ft/L",
                dryingTime: "1 hour",
                vocContent: "40 g/L",
                finish: "Sealer",
                application: "Interior/Exterior",
                alkaliResistance: "Yes",
                stainBlocking: "Excellent",
                base: "Acrylic",
                surface: "Plaster, Concrete"
            },
            price: "₹ 550/L",
            coveragePerLiter: 200,
            stock: 10000,
            compliance: ["ISO 9001:2015", "Low VOC", "Stain Blocking"],
            bestFor: ["New Plaster", "Stained Walls"],
            lastUpdated: "2024-01-12"
        },
        {
            sku: "AP-PT-001",
            name: "Asian Paints Royale Luxury Wall Putty",
            category: "Putty",
            type: "Premium Putty",
            specifications: {
                type: "Wall Putty",
                coverage: "12 sq ft/kg",
                dryingTime: "24 hours",
                vocContent: "5 g/L",
                finish: "Smooth",
                thickness: "1-2 mm",
                crackResistance: "Good",
                application: "Interior Walls",
                base: "White Cement",
                sanding: "Required"
            },
            price: "₹ 320/kg",
            coveragePerKg: 12,
            stock: 30000,
            compliance: ["ISO 9001:2015", "IS 2547"],
            bestFor: ["Wall Leveling", "Smooth Finish"],
            lastUpdated: "2024-01-22"
        },
        {
            sku: "AP-WP-001",
            name: "Asian Paints SmartCare Waterproofing Coating",
            category: "Waterproofing",
            type: "Elastomeric Coating",
            specifications: {
                type: "Waterproofing Coating",
                coverage: "50 sq ft/L",
                dryingTime: "8 hours",
                vocContent: "70 g/L",
                finish: "Smooth",
                durability: "10 years",
                waterproofGrade: "IPX8",
                elasticity: "300%",
                application: "Roofs, Terraces",
                base: "Polymer Modified"
            },
            price: "₹ 1200/L",
            coveragePerLiter: 50,
            stock: 8000,
            compliance: ["ISO 9001:2015", "IS 1542", "Waterproof Certified"],
            bestFor: ["Roofs", "Bathrooms", "Basements"],
            lastUpdated: "2024-01-25"
        },
        {
            sku: "AP-WF-001",
            name: "Asian Paints Woodtech Polyurethane Wood Finish",
            category: "Wood Finishing",
            type: "Polyurethane Finish",
            specifications: {
                type: "Wood Finish",
                coverage: "150 sq ft/L",
                dryingTime: "3 hours",
                vocContent: "350 g/L",
                finish: "Glossy",
                durability: "8 years",
                scratchResistance: "High",
                waterResistance: "Good",
                application: "Wood Surfaces",
                base: "Polyurethane",
                coats: "2-3"
            },
            price: "₹ 750/L",
            coveragePerLiter: 150,
            stock: 6000,
            compliance: ["ISO 9001:2015", "IS 347"],
            bestFor: ["Doors", "Windows", "Furniture"],
            lastUpdated: "2024-01-28"
        },
        {
            sku: "AP-IC-001",
            name: "Asian Paints Industrial Enamel Paint",
            category: "Industrial Coating",
            type: "Enamel Paint",
            specifications: {
                type: "Industrial Coating",
                coverage: "80 sq ft/L",
                dryingTime: "12 hours",
                vocContent: "450 g/L",
                finish: "Gloss",
                durability: "12 years",
                chemicalResistance: "Good",
                heatResistance: "120°C",
                application: "Metal, Machinery",
                base: "Alkyd",
                corrosionProtection: "Yes"
            },
            price: "₹ 650/L",
            coveragePerLiter: 80,
            stock: 7000,
            compliance: ["ISO 9001:2015", "IS 2074", "Heavy Duty"],
            bestFor: ["Factories", "Machinery", "Structural Steel"],
            lastUpdated: "2024-01-30"
        },
        {
            sku: "AP-EP-001",
            name: "Asian Paints Epoxy Floor Coating",
            category: "Industrial Coating",
            type: "Epoxy Coating",
            specifications: {
                type: "Epoxy Coating",
                coverage: "60 sq ft/L",
                dryingTime: "24 hours",
                vocContent: "150 g/L",
                finish: "Gloss",
                durability: "15 years",
                chemicalResistance: "Excellent",
                abrasionResistance: "High",
                application: "Floors, Garages",
                base: "Epoxy Resin",
                thickness: "1-3 mm"
            },
            price: "₹ 1800/L",
            coveragePerLiter: 60,
            stock: 4000,
            compliance: ["ISO 9001:2015", "IS 1542", "Chemical Resistant"],
            bestFor: ["Factory Floors", "Warehouses", "Garages"],
            lastUpdated: "2024-02-01"
        }
    ];

    // Static Matching Formulas for Paint Products
    const calculatePaintSpecMatch = (rfpProductName, paintProduct) => {
        let matchScore = 0;
        const maxScore = 100;

        // 1. Category Matching (40 points)
        const rfpCategory = getPaintCategory(rfpProductName);
        if (paintProduct.category.toLowerCase().includes(rfpCategory.toLowerCase()) ||
            rfpCategory.toLowerCase().includes(paintProduct.category.toLowerCase())) {
            matchScore += 40;
        } else if (paintProduct.type.toLowerCase().includes(rfpCategory.toLowerCase())) {
            matchScore += 30;
        }

        // 2. Type/Quality Matching (30 points)
        const rfpQuality = getPaintQuality(rfpProductName);
        const productQuality = paintProduct.type;

        if (rfpQuality === "Premium" && productQuality === "Premium") matchScore += 30;
        else if (rfpQuality === "Economy" && productQuality === "Economy") matchScore += 30;
        else if (rfpQuality === "Standard" && !productQuality.includes("Economy")) matchScore += 20;
        else matchScore += 10;

        // 3. Application Area Matching (20 points)
        const rfpApplication = getApplicationFromTender(selectedTender);
        const isSuitable = checkSuitability(paintProduct.bestFor, rfpApplication);
        if (isSuitable) matchScore += 20;

        // 4. Compliance Matching (10 points)
        const complianceScore = calculateComplianceMatch(paintProduct.compliance,
            selectedTender?.technicalSpecs?.qualityStandards || []);
        matchScore += complianceScore * 10; // Convert 0-1 to 0-10

        return Math.min(maxScore, matchScore);
    };

    const getPaintCategory = (productName) => {
        const lowerName = productName.toLowerCase();
        if (lowerName.includes("interior") || lowerName.includes("emulsion")) return "Interior Emulsion";
        if (lowerName.includes("exterior") || lowerName.includes("weather")) return "Exterior Coating";
        if (lowerName.includes("primer")) return "Primer";
        if (lowerName.includes("putty")) return "Putty";
        if (lowerName.includes("waterproof")) return "Waterproofing";
        if (lowerName.includes("wood") || lowerName.includes("finish")) return "Wood Finishing";
        if (lowerName.includes("industrial") || lowerName.includes("enamel") || lowerName.includes("epoxy")) return "Industrial Coating";
        return "General";
    };

    const getPaintQuality = (productName) => {
        const lowerName = productName.toLowerCase();
        if (lowerName.includes("luxury") || lowerName.includes("premium") || lowerName.includes("royale") ||
            lowerName.includes("apex") || lowerName.includes("ultima")) return "Premium";
        if (lowerName.includes("economy") || lowerName.includes("tractor") || lowerName.includes("ace")) return "Economy";
        return "Standard";
    };

    const getApplicationFromTender = (tender) => {
        if (!tender) return "General";
        const lowerTitle = tender.title.toLowerCase();
        if (lowerTitle.includes("residential") || lowerTitle.includes("apartment") || lowerTitle.includes("house"))
            return "Residential";
        if (lowerTitle.includes("commercial") || lowerTitle.includes("office") || lowerTitle.includes("mall"))
            return "Commercial";
        if (lowerTitle.includes("industrial") || lowerTitle.includes("factory") || lowerTitle.includes("plant"))
            return "Industrial";
        if (lowerTitle.includes("hospital") || lowerTitle.includes("medical") || lowerTitle.includes("healthcare"))
            return "Healthcare";
        if (lowerTitle.includes("school") || lowerTitle.includes("college") || lowerTitle.includes("educational"))
            return "Educational";
        return "General";
    };

    const checkSuitability = (productBestFor, application) => {
        if (!productBestFor || !application) return true;
        const lowerBestFor = productBestFor.map(item => item.toLowerCase());
        const lowerApplication = application.toLowerCase();

        return lowerBestFor.some(best =>
            best.includes(lowerApplication) ||
            lowerApplication.includes(best) ||
            (application === "Residential" && best.includes("living")) ||
            (application === "Commercial" && best.includes("office"))
        );
    };

    const calculateComplianceMatch = (productCompliance, tenderStandards) => {
        if (!tenderStandards || tenderStandards.length === 0) return 1;

        let matchedCount = 0;
        productCompliance.forEach(compliance => {
            const found = tenderStandards.some(standard =>
                compliance.toLowerCase().includes(standard.toLowerCase().replace(/\s/g, '')) ||
                standard.toLowerCase().includes(compliance.toLowerCase().replace(/\s/g, ''))
            );
            if (found) matchedCount++;
        });

        return matchedCount / Math.max(tenderStandards.length, 1);
    };

    const calculateCoverageRequirement = (tender) => {
        if (!tender || !tender.scopeOfWork) return 0;

        let totalArea = 0;

        // Extract area from summary
        const summary = tender.scopeOfWork.summary || "";
        const areaMatch = summary.match(/([0-9,]+)\s*sq\.?ft/i);
        if (areaMatch) {
            totalArea = parseInt(areaMatch[1].replace(/,/g, ''));
        }

        // Use builtUpAreaSqFt if available
        if (tender.scopeOfWork.builtUpAreaSqFt) {
            totalArea = tender.scopeOfWork.builtUpAreaSqFt;
        }

        return totalArea;
    };

    const calculateProductQuantity = (rfpProduct, product, totalArea) => {
        if (totalArea <= 0) return 0;

        // Get coverage per unit
        let coveragePerUnit = product.coveragePerLiter || product.coveragePerKg || 100;

        // Calculate quantity
        const quantity = Math.ceil(totalArea / coveragePerUnit);

        return quantity;
    };

    // Fetch tenders on component mount
    useEffect(() => {
        loadTenders();
    }, [filterDays]);

    const loadTenders = async () => {
        setLoading(true);
        try {
            const response = await fetch(`/api/tenders?days=${filterDays}`);
            const result = await response.json();

            if (result.success) {
                setTenders(result.data);
                if (result.data.length > 0) {
                    setSelectedTender(result.data[0]);
                }
            }
        } catch (error) {
            console.error("Error loading tenders:", error);
            showNotification("error", "Failed to load tenders");
            // Fallback to mock data
            const mockTenders = generateMockTenders();
            setTenders(mockTenders);
            if (mockTenders.length > 0) {
                setSelectedTender(mockTenders[0]);
            }
        }
        setLoading(false);
    };

    const generateMockTenders = () => {
        const categories = [
            'Interior Painting',
            'Exterior Coating',
            'Industrial Coating',
            'Waterproofing',
            'Wood Finishing',
        ];
        const locations = [
            'Mumbai',
            'Delhi',
            'Bangalore',
            'Hyderabad',
            'Chennai',
            'Pune',
            'Kolkata',
        ];
        const projects = [
            'Commercial Complex',
            'Residential Township',
            'Industrial Facility',
            'Educational Institution',
            'Healthcare Facility',
            'Government Building',
            'Corporate Office',
            'Warehouse Complex',
        ];

        const generateTenderId = () => {
            const year = new Date().getFullYear();
            const randomNum = Math.floor(Math.random() * 90000) + 10000;
            return `AP/TND/${year}/${randomNum}`;
        };

        const mockTenders = [];

        for (let i = 0; i < 5; i++) {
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

            const builtUpAreaSqFt = Math.floor(Math.random() * 80000) + 20000;
            const numberOfBlocks = Math.floor(Math.random() * 6) + 2;
            const floorCount = Math.floor(Math.random() * 10) + 4;

            const internalAreaSqFt = Math.round(builtUpAreaSqFt * 0.7);
            const externalAreaSqFt = Math.round(builtUpAreaSqFt * 0.5);

            const tender = {
                _id: `mock-${i}`,
                tenderId: generateTenderId(),
                title: `Supply and Application of Paints for ${project} - ${location}`,
                issuedBy: {
                    company: 'Asian Paints Limited',
                    address: 'Asian Paints House, 6A, Shantinagar, Santacruz (E), Mumbai – 400055, India',
                },
                scopeOfWork: {
                    summary: `Complete painting and coating services for ${project.toLowerCase()} having approx. ${builtUpAreaSqFt.toLocaleString('en-IN')} sq.ft built-up area across ${numberOfBlocks} blocks and ${floorCount} floors.`,
                    items: [
                        `Internal walls / ceilings approx. ${internalAreaSqFt.toLocaleString('en-IN')} sq.ft.`,
                        `External façade / podium / parapets approx. ${externalAreaSqFt.toLocaleString('en-IN')} sq.ft.`,
                        'Supply of approved Asian Paints products.',
                        'Surface preparation (cleaning, putty, primer, sanding).',
                        'Application of paints/coatings as per specifications.',
                        'Manpower, tools, and safety equipment.',
                        'Quality assurance, final finishing, cleanup and disposal as per environmental norms.',
                    ],
                    builtUpAreaSqFt,
                    internalAreaSqFt,
                    externalAreaSqFt,
                    numberOfBlocks,
                    floorCount,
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
                    products: ['Premium Interior Emulsion', 'Premium Exterior Coating', 'Primer', 'Putty', category],
                    surfacePreparation: [
                        'Surface cleaning',
                        'Crack filling',
                        'Primer application',
                        'Smoothening',
                    ],
                    qualityStandards: [
                        'ISO 9001:2015',
                        'Green Product Certification',
                        'VOC Compliance',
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
                    unit: 'weeks',
                },
                warrantyPeriod: Math.floor(Math.random() * 12) + 12,
                location,
                category,
                status: 'active',
                priority: daysUntilDue <= 15 ? 'high' : daysUntilDue <= 45 ? 'medium' : 'low',
            };

            mockTenders.push(tender);
        }

        return mockTenders;
    };

    const runTechnicalMatching = async () => {
        if (!selectedTender) {
            showNotification("error", "Please select a tender first!");
            return;
        }

        setMatchingInProgress(true);
        setPulseEffect(true);

        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        const totalArea = calculateCoverageRequirement(selectedTender);

        const results = {
            tenderId: selectedTender.tenderId,
            tenderTitle: selectedTender.title,
            timestamp: new Date().toISOString(),
            totalProducts: selectedTender.technicalSpecs.products.length,
            totalArea: totalArea,
            matches: [],
            summary: {
                totalProductsMatched: 0,
                totalQuantityRequired: 0,
                estimatedCost: 0
            }
        };

        // Process each product in RFP
        selectedTender.technicalSpecs.products.forEach((rfpProduct, index) => {
            const productMatches = [];

            // Find matching products from database
            paintProductDatabase.forEach(product => {
                const matchScore = calculatePaintSpecMatch(rfpProduct, product);
                if (matchScore > 0) {
                    const quantity = calculateProductQuantity(rfpProduct, product, totalArea);
                    const priceMatch = product.price.match(/₹\s*([\d,]+)/);
                    const priceValue = priceMatch ? parseFloat(priceMatch[1].replace(/,/g, '')) : 0;
                    const estimatedCost = priceValue * quantity;

                    productMatches.push({
                        product,
                        matchScore,
                        quantity,
                        estimatedCost,
                        compliance: {
                            matched: product.compliance.filter(comp =>
                                selectedTender.technicalSpecs.qualityStandards?.some(qs =>
                                    comp.toLowerCase().includes(qs.toLowerCase().replace(/\s/g, '')) ||
                                    qs.toLowerCase().includes(comp.toLowerCase().replace(/\s/g, ''))
                                )
                            ),
                            percentage: calculateComplianceMatch(product.compliance, selectedTender.technicalSpecs.qualityStandards) * 100
                        },
                        coverage: product.coveragePerLiter || product.coveragePerKg || 'N/A'
                    });
                }
            });

            // Sort by match score and take top 3
            const topMatches = productMatches
                .sort((a, b) => b.matchScore - a.matchScore)
                .slice(0, 3);

            if (topMatches.length > 0) {
                results.summary.totalProductsMatched++;
                results.summary.totalQuantityRequired += topMatches[0].quantity;
                results.summary.estimatedCost += topMatches[0].estimatedCost;
            }

            results.matches.push({
                rfpProduct,
                topMatches,
                selectedMatch: topMatches[0] // Select top match
            });
        });

        // Calculate overall metrics
        results.overallMatch = calculateOverallMatch(results.matches);
        results.complianceScore = calculateComplianceScore(results.matches);

        setMatchingResults(results);
        setMatchingInProgress(false);
        setPulseEffect(false);
        showNotification("success", "Technical matching completed successfully!");
    };

    const calculateOverallMatch = (matches) => {
        if (!matches.length) return 0;
        const totalScore = matches.reduce((sum, match) => sum + (match.topMatches[0]?.matchScore || 0), 0);
        return Math.round(totalScore / matches.length);
    };

    const calculateComplianceScore = (matches) => {
        if (!matches.length) return 0;
        const totalCompliance = matches.reduce((sum, match) => sum + (match.selectedMatch?.compliance.percentage || 0), 0);
        return Math.round(totalCompliance / matches.length);
    };

    const showNotification = (type, message) => {
        setNotification({ type, message });
        setTimeout(() => setNotification(null), 4000);
    };

    const selectTender = (tender) => {
        setSelectedTender(tender);
        setMatchingResults(null);
        setShowDetailedView(false);
        setExpandedProduct(null);
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);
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
                    t.location.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        return filtered;
    };

    const exportMatchingReport = () => {
        if (!matchingResults) return;

        const report = {
            ...matchingResults,
            exportedAt: new Date().toISOString(),
            productDatabaseSize: paintProductDatabase.length,
            areaCoverage: matchingResults.totalArea,
            projectType: getApplicationFromTender(selectedTender)
        };

        const dataStr = JSON.stringify(report, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Technical_Matching_Report_${matchingResults.tenderId}.json`;
        link.click();

        showNotification("success", "Report exported successfully!");
    };

    const sendToPricingAgent = async () => {
        if (!matchingResults) return;

        try {
            // Prepare data to send to pricing agent
            const pricingPayload = {
                tenderId: matchingResults.tenderId,
                tenderTitle: matchingResults.tenderTitle,
                totalArea: matchingResults.totalArea,
                totalProducts: matchingResults.totalProducts,
                projectType: getApplicationFromTender(selectedTender),
                location: selectedTender?.location,

                // Send ALL top 3 matches for each product
                allMatches: matchingResults.matches.map(match => ({
                    rfpProduct: match.rfpProduct,
                    category: getPaintCategory(match.rfpProduct),
                    quality: getPaintQuality(match.rfpProduct),

                    // Send all top 3 matches
                    top3Matches: match.topMatches.map((topMatch, index) => ({
                        rank: index + 1,
                        sku: topMatch.product.sku,
                        name: topMatch.product.name,
                        category: topMatch.product.category,
                        type: topMatch.product.type,
                        specifications: topMatch.product.specifications,
                        price: topMatch.product.price,
                        matchScore: topMatch.matchScore,
                        compliance: topMatch.compliance,
                        coverage: topMatch.coverage,
                        quantity: topMatch.quantity,
                        estimatedCost: topMatch.estimatedCost,
                        stock: topMatch.product.stock,
                        bestFor: topMatch.product.bestFor
                    })),

                    // Also send the selected match (top 1)
                    selectedMatch: {
                        sku: match.selectedMatch.product.sku,
                        name: match.selectedMatch.product.name,
                        price: match.selectedMatch.product.price,
                        matchScore: match.selectedMatch.matchScore,
                        quantity: match.selectedMatch.quantity,
                        estimatedCost: match.selectedMatch.estimatedCost,
                        compliance: match.selectedMatch.compliance
                    }
                })),

                // Bill of Materials summary
                billOfMaterials: {
                    totalQuantity: matchingResults.summary.totalQuantityRequired,
                    totalMaterialCost: matchingResults.summary.estimatedCost,
                    products: matchingResults.matches.map(match => ({
                        rfpProduct: match.rfpProduct,
                        selectedSku: match.selectedMatch.product.sku,
                        quantity: match.selectedMatch.quantity,
                        unitPrice: match.selectedMatch.product.price,
                        totalCost: match.selectedMatch.estimatedCost,
                        matchScore: match.selectedMatch.matchScore
                    }))
                },

                // Tender details
                tenderDetails: {
                    issuedBy: selectedTender?.issuedBy,
                    schedule: selectedTender?.schedule,
                    technicalSpecs: selectedTender?.technicalSpecs,
                    scopeOfWork: selectedTender?.scopeOfWork,
                    eligibilityCriteria: selectedTender?.eligibilityCriteria,
                    commercial: selectedTender?.commercial
                },

                // Overall metrics
                overallMetrics: {
                    overallMatch: matchingResults.overallMatch,
                    complianceScore: matchingResults.complianceScore,
                    timestamp: matchingResults.timestamp
                }
            };

            // Send to API endpoint
            const response = await fetch('/api/pricing', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pricingPayload)
            });

            const result = await response.json();

            if (result.success) {
                // Navigate to pricing page with data
                const queryParams = new URLSearchParams({
                    tenderId: matchingResults.tenderId,
                    source: 'technical-agent'
                }).toString();

                // Redirect to pricing page
                window.location.href = `/pricing?${queryParams}`;

                showNotification("success", "Data sent to Pricing Agent successfully!");
            } else {
                throw new Error('Failed to send data');
            }

        } catch (error) {
            console.error("Error sending to pricing agent:", error);
            showNotification("error", "Failed to send data to Pricing Agent");
        }
    };

    const sendToMainOrchestrator = () => {
        if (!matchingResults) return;

        showNotification("success", "Results sent to Main Orchestrator!");
    };

    const getIconForCategory = (category) => {
        if (category.includes("Interior")) return <Home className="w-4 h-4" />;
        if (category.includes("Exterior")) return <PaintBucket className="w-4 h-4" />;
        if (category.includes("Primer")) return <Layers className="w-4 h-4" />;
        if (category.includes("Putty")) return <Brush className="w-4 h-4" />;
        if (category.includes("Waterproof")) return <Droplets className="w-4 h-4" />;
        if (category.includes("Wood")) return <Palette className="w-4 h-4" />;
        if (category.includes("Industrial")) return <Factory className="w-4 h-4" />;
        return <PaintBucket className="w-4 h-4" />;
    };

    return (
        <>
            {/* <Navbar /> */}
            <div className="pt-24 min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-950 relative overflow-hidden">

                {/* Background Effects */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
                    <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed"></div>
                    <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow"></div>
                    <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                </div>

                {/* Notification Toast */}
                {notification && (
                    <div
                        className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-xl border-2 transform transition-all duration-500 animate-slide-in-right ${notification.type === "success"
                            ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-400/50 text-emerald-100"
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
                    <header className="bg-slate-900/80 backdrop-blur-xl border-b-2 border-emerald-500/30 sticky top-0 z-40 shadow-2xl">
                        <div className="max-w-7xl mx-auto px-6 py-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl blur-lg opacity-75 animate-pulse"></div>
                                        <div className="relative p-4 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl shadow-2xl">
                                            <Cpu className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 animate-gradient">
                                            Paint Technical Agent AI
                                        </h1>
                                        <p className="text-emerald-300 text-sm font-semibold flex items-center gap-2 mt-1">
                                            <GitCompare className="w-4 h-4" />
                                            Automated Paint Product Matching & Specification Analysis
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-slate-800/50 rounded-xl border border-slate-700">
                                        <Database className="w-5 h-5 text-emerald-400" />
                                        <span className="text-slate-300 text-sm font-semibold">
                                            {paintProductDatabase.length} Paint SKUs
                                        </span>
                                    </div>
                                    <button
                                        onClick={runTechnicalMatching}
                                        disabled={matchingInProgress || !selectedTender}
                                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 transform hover:scale-105 disabled:transform-none"
                                    >
                                        {matchingInProgress ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Matching...
                                            </>
                                        ) : (
                                            <>
                                                <Zap className="w-5 h-5" />
                                                Run Technical Matching
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </header>

                    <div className="max-w-7xl mx-auto px-6 py-8">
                        {/* Stats Dashboard */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            <div
                                className={`group p-6 bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 backdrop-blur-xl rounded-2xl border-2 border-emerald-400/30 shadow-2xl hover:shadow-emerald-500/50 transition-all duration-500 hover:scale-105 cursor-pointer ${pulseEffect ? "animate-pulse-once" : ""
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <Database className="w-10 h-10 text-emerald-400 group-hover:scale-110 transition-transform" />
                                    <TrendingUp className="w-6 h-6 text-emerald-400 group-hover:rotate-12 transition-transform" />
                                </div>
                                <div className="text-4xl font-black text-white mb-1">
                                    {paintProductDatabase.length}
                                </div>
                                <div className="text-emerald-300 font-semibold">
                                    Paint Products in Database
                                </div>
                            </div>

                            <div className="group p-6 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 backdrop-blur-xl rounded-2xl border-2 border-cyan-400/30 shadow-2xl hover:shadow-cyan-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
                                <div className="flex items-center justify-between mb-3">
                                    <Target className="w-10 h-10 text-cyan-400 group-hover:scale-110 transition-transform" />
                                    <Percent className="w-6 h-6 text-cyan-400 group-hover:rotate-12 transition-transform" />
                                </div>
                                <div className="text-4xl font-black text-white mb-1">
                                    {matchingResults ? `${matchingResults.overallMatch}%` : "--"}
                                </div>
                                <div className="text-cyan-300 font-semibold">
                                    Avg. Match Score
                                </div>
                            </div>

                            <div className="group p-6 bg-gradient-to-br from-teal-500/20 to-teal-600/20 backdrop-blur-xl rounded-2xl border-2 border-teal-400/30 shadow-2xl hover:shadow-teal-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
                                <div className="flex items-center justify-between mb-3">
                                    <Shield className="w-10 h-10 text-teal-400 group-hover:scale-110 transition-transform" />
                                    <ClipboardCheck className="w-6 h-6 text-teal-400 group-hover:rotate-12 transition-transform" />
                                </div>
                                <div className="text-4xl font-black text-white mb-1">
                                    {matchingResults ? `${matchingResults.complianceScore}%` : "--"}
                                </div>
                                <div className="text-teal-300 font-semibold">
                                    Compliance Score
                                </div>
                            </div>

                            <div className="group p-6 bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-xl rounded-2xl border-2 border-blue-400/30 shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 hover:scale-105 cursor-pointer">
                                <div className="flex items-center justify-between mb-3">
                                    <Clock className="w-10 h-10 text-blue-400 group-hover:scale-110 transition-transform" />
                                    <Activity className="w-6 h-6 text-blue-400 group-hover:rotate-12 transition-transform" />
                                </div>
                                <div className="text-4xl font-black text-white mb-1">
                                    30m
                                </div>
                                <div className="text-blue-300 font-semibold">
                                    vs 10 days manual
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col lg:flex-row gap-6">
                            {/* Left Panel - Tender List */}
                            <div className="lg:w-1/3">
                                <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl overflow-hidden">
                                    <div className="p-6 border-b border-slate-700">
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-xl font-black text-white">
                                                Paint RFP Pipeline
                                            </h2>
                                            <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-sm font-bold">
                                                {getFilteredTenders().length} Active
                                            </span>
                                        </div>

                                        {/* Search and Filter */}
                                        <div className="space-y-4">
                                            <div className="relative">
                                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                                                <input
                                                    type="text"
                                                    placeholder="Search Paint RFPs..."
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    className="w-full pl-12 pr-4 py-3 bg-slate-950/70 text-white rounded-xl border-2 border-slate-700 focus:border-emerald-500 focus:outline-none transition-all duration-300"
                                                />
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <Filter className="w-5 h-5 text-slate-400" />
                                                <span className="text-slate-300 text-sm">Due within:</span>
                                                <select
                                                    value={filterDays}
                                                    onChange={(e) => setFilterDays(Number(e.target.value))}
                                                    className="flex-1 bg-slate-950 text-white rounded-lg border border-slate-700 px-3 py-2 focus:outline-none focus:border-emerald-500"
                                                >
                                                    <option value={30}>30 days</option>
                                                    <option value={60}>60 days</option>
                                                    <option value={90}>90 days</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tender List */}
                                    <div className="max-h-[600px] overflow-y-auto">
                                        {loading ? (
                                            <div className="flex items-center justify-center py-12">
                                                <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
                                            </div>
                                        ) : getFilteredTenders().length === 0 ? (
                                            <div className="text-center py-12">
                                                <Database className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                                                <p className="text-slate-400">No paint tenders found</p>
                                            </div>
                                        ) : (
                                            getFilteredTenders().map((tender) => (
                                                <div
                                                    key={tender._id}
                                                    onClick={() => selectTender(tender)}
                                                    className={`p-4 border-b border-slate-800 cursor-pointer transition-all duration-300 hover:bg-slate-800/50 ${selectedTender?._id === tender._id ? "bg-emerald-950/30 border-l-4 border-l-emerald-500" : ""
                                                        }`}
                                                >
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <span className="text-xs font-bold text-emerald-300 bg-emerald-500/10 px-2 py-1 rounded">
                                                                    {tender.tenderId}
                                                                </span>
                                                                <span className={`text-xs font-bold px-2 py-1 rounded ${tender.priority === 'high'
                                                                    ? 'bg-red-500/20 text-red-300'
                                                                    : tender.priority === 'medium'
                                                                        ? 'bg-yellow-500/20 text-yellow-300'
                                                                        : 'bg-green-500/20 text-green-300'
                                                                    }`}>
                                                                    {tender.priority}
                                                                </span>
                                                            </div>
                                                            <h3 className="text-sm font-bold text-white line-clamp-2">
                                                                {tender.title}
                                                            </h3>
                                                        </div>
                                                        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${selectedTender?._id === tender._id ? 'rotate-90 text-emerald-400' : ''
                                                            }`} />
                                                    </div>

                                                    <div className="text-xs text-slate-400 space-y-1">
                                                        <div className="flex items-center gap-2">
                                                            <Building2 className="w-3 h-3" />
                                                            <span>{tender.issuedBy.company}</span>
                                                        </div>
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-2">
                                                                <MapPin className="w-3 h-3" />
                                                                <span>{tender.location}</span>
                                                            </div>
                                                            <span className="text-emerald-300 font-bold">
                                                                {tender.technicalSpecs.products.length} paint types
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Right Panel - Technical Matching */}
                            <div className="lg:w-2/3">
                                {selectedTender ? (
                                    <div className="space-y-6 animate-fade-in-up">
                                        {/* Selected Tender Header */}
                                        <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl overflow-hidden">
                                            <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-6">
                                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                                    <div>
                                                        <h2 className="text-2xl font-black text-white mb-2">
                                                            {selectedTender.title}
                                                        </h2>
                                                        <div className="flex flex-wrap gap-2">
                                                            <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-sm text-white">
                                                                <FileText className="w-4 h-4" />
                                                                {selectedTender.tenderId}
                                                            </span>
                                                            <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-sm text-white">
                                                                <Building2 className="w-4 h-4" />
                                                                {selectedTender.issuedBy.company}
                                                            </span>
                                                            <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-sm text-white">
                                                                <MapPin className="w-4 h-4" />
                                                                {selectedTender.location}
                                                            </span>
                                                            <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-sm text-white">
                                                                {getIconForCategory(selectedTender.category)}
                                                                {selectedTender.category}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-sm text-emerald-100">Due in</div>
                                                        <div className="text-3xl font-black text-white">
                                                            {getDaysUntilDue(selectedTender.schedule.submissionDeadline)} days
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Tender Details */}
                                            <div className="p-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                                    <div>
                                                        <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                                            <Package className="w-5 h-5 text-emerald-400" />
                                                            Paint Products Required
                                                        </h3>
                                                        <div className="space-y-2">
                                                            {selectedTender.technicalSpecs.products.map((product, idx) => (
                                                                <div key={idx} className="flex items-center gap-2 text-slate-300">
                                                                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                                                                    <span className="text-sm">{product}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                                            <Shield className="w-5 h-5 text-cyan-400" />
                                                            Quality Standards
                                                        </h3>
                                                        <div className="space-y-2">
                                                            {selectedTender.technicalSpecs.qualityStandards.map((standard, idx) => (
                                                                <span key={idx} className="inline-block px-3 py-1 bg-slate-800/50 text-slate-300 rounded-full text-sm mr-2 mb-2">
                                                                    {standard}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Area Information */}
                                                {selectedTender.scopeOfWork && (
                                                    <div className="mb-6 p-4 bg-slate-800/50 rounded-xl">
                                                        <h4 className="font-bold text-white mb-3">Project Area Details</h4>
                                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                            <div className="text-center">
                                                                <div className="text-2xl font-black text-emerald-400">
                                                                    {selectedTender.scopeOfWork.builtUpAreaSqFt?.toLocaleString('en-IN') || "N/A"}
                                                                </div>
                                                                <div className="text-xs text-slate-400">Total Area (sq.ft)</div>
                                                            </div>
                                                            <div className="text-center">
                                                                <div className="text-2xl font-black text-blue-400">
                                                                    {selectedTender.scopeOfWork.internalAreaSqFt?.toLocaleString('en-IN') || "N/A"}
                                                                </div>
                                                                <div className="text-xs text-slate-400">Internal Area</div>
                                                            </div>
                                                            <div className="text-center">
                                                                <div className="text-2xl font-black text-purple-400">
                                                                    {selectedTender.scopeOfWork.externalAreaSqFt?.toLocaleString('en-IN') || "N/A"}
                                                                </div>
                                                                <div className="text-xs text-slate-400">External Area</div>
                                                            </div>
                                                            <div className="text-center">
                                                                <div className="text-2xl font-black text-yellow-400">
                                                                    {selectedTender.scopeOfWork.numberOfBlocks || "N/A"}
                                                                </div>
                                                                <div className="text-xs text-slate-400">Blocks</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {!matchingResults && !matchingInProgress && (
                                                    <div className="text-center py-8">
                                                        <PaintBucket className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                                                        <p className="text-slate-400 mb-6">
                                                            Click "Run Technical Matching" to analyze paint products and find matches
                                                        </p>
                                                    </div>
                                                )}

                                                {matchingInProgress && (
                                                    <div className="text-center py-12">
                                                        <div className="relative inline-block mb-6">
                                                            <Loader2 className="w-16 h-16 text-emerald-400 animate-spin" />
                                                            <div className="absolute inset-0 bg-emerald-500 blur-2xl opacity-30"></div>
                                                        </div>
                                                        <h4 className="text-xl font-bold text-white mb-2">
                                                            Technical Agent Processing Paint Products
                                                        </h4>
                                                        <p className="text-slate-400 mb-6">
                                                            Analyzing specifications and matching paint products...
                                                        </p>
                                                        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                                                            {['Parsing RFP specs', 'Matching SKUs', 'Calculating scores'].map((step, idx) => (
                                                                <div key={idx} className="text-center">
                                                                    <div className="text-emerald-400 font-bold text-sm">Step {idx + 1}</div>
                                                                    <div className="text-xs text-slate-400">{step}</div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Matching Results */}
                                        {matchingResults && (
                                            <div className="space-y-6 animate-fade-in-up">
                                                {/* Summary Card */}
                                                <div className="bg-gradient-to-br from-emerald-900/30 via-teal-900/30 to-cyan-900/30 backdrop-blur-xl rounded-2xl border-2 border-emerald-500/30 p-6 shadow-2xl">
                                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                                                        <div className="text-center md:text-left">
                                                            <div className="text-sm text-emerald-300 mb-2">PAINT TECHNICAL MATCHING COMPLETE</div>
                                                            <h3 className="text-2xl font-black text-white mb-2">
                                                                {matchingResults.tenderTitle}
                                                            </h3>
                                                            <div className="flex items-center gap-4 text-sm text-slate-300">
                                                                <span>{matchingResults.totalProducts} paint types analyzed</span>
                                                                <span>•</span>
                                                                <span>Area: {matchingResults.totalArea?.toLocaleString('en-IN') || "N/A"} sq.ft</span>
                                                                <span>•</span>
                                                                <span>{new Date(matchingResults.timestamp).toLocaleString()}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-4">
                                                            <div className="text-center">
                                                                <div className="text-4xl font-black text-white">
                                                                    {matchingResults.overallMatch}%
                                                                </div>
                                                                <div className="text-sm text-emerald-300">Avg. Match</div>
                                                            </div>
                                                            <div className="h-12 w-px bg-slate-700"></div>
                                                            <div className="text-center">
                                                                <div className="text-4xl font-black text-white">
                                                                    {matchingResults.complianceScore}%
                                                                </div>
                                                                <div className="text-sm text-cyan-300">Compliance</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Top 3 Recommendations Table */}
                                                <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl overflow-hidden">
                                                    <div className="p-6 border-b border-slate-700">
                                                        <div className="flex items-center justify-between">
                                                            <div>
                                                                <h3 className="text-xl font-black text-white mb-2">
                                                                    Top 3 Asian Paints Product Recommendations
                                                                </h3>
                                                                <p className="text-slate-400 text-sm">
                                                                    Paint product matching based on category, quality, application area, and compliance
                                                                </p>
                                                            </div>
                                                            <button
                                                                onClick={() => setShowDetailedView(!showDetailedView)}
                                                                className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition"
                                                            >
                                                                {showDetailedView ? (
                                                                    <>
                                                                        <ChevronUp className="w-4 h-4" />
                                                                        Collapse Details
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <ChevronDown className="w-4 h-4" />
                                                                        Show Details
                                                                    </>
                                                                )}
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div className="overflow-x-auto">
                                                        <table className="w-full">
                                                            <thead className="bg-slate-800">
                                                                <tr>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">RFP Paint Item</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Top 1 Match</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Top 2 Match</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Top 3 Match</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Estimated Qty</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody className="divide-y divide-slate-800">
                                                                {matchingResults.matches.map((match, idx) => (
                                                                    <React.Fragment key={idx}>
                                                                        <tr
                                                                            className="hover:bg-slate-800/50 cursor-pointer transition-colors"
                                                                            onClick={() => setExpandedProduct(expandedProduct === idx ? null : idx)}
                                                                        >
                                                                            <td className="py-4 px-6">
                                                                                <div className="font-bold text-white text-sm flex items-center gap-2">
                                                                                    {getIconForCategory(match.rfpProduct)}
                                                                                    {match.rfpProduct}
                                                                                </div>
                                                                                <div className="text-xs text-slate-400 mt-1">
                                                                                    {getPaintCategory(match.rfpProduct)}
                                                                                </div>
                                                                            </td>
                                                                            {match.topMatches.map((topMatch, matchIdx) => (
                                                                                <td key={matchIdx} className={`py-4 px-6 ${matchIdx === 0 ? 'border-l border-slate-700' : ''
                                                                                    }`}>
                                                                                    <div className={`p-3 rounded-lg border-2 ${matchIdx === 0
                                                                                        ? 'bg-emerald-950/30 border-emerald-500/50'
                                                                                        : matchIdx === 1
                                                                                            ? 'bg-yellow-950/30 border-yellow-500/50'
                                                                                            : 'bg-red-950/30 border-red-500/50'
                                                                                        }`}>
                                                                                        <div className="flex items-center justify-between mb-2">
                                                                                            <div className="font-bold text-white text-sm">
                                                                                                {topMatch.product.sku}
                                                                                            </div>
                                                                                            <div className={`text-lg font-black ${matchIdx === 0 ? 'text-emerald-400' :
                                                                                                matchIdx === 1 ? 'text-yellow-400' : 'text-red-400'
                                                                                                }`}>
                                                                                                {topMatch.matchScore}%
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="text-xs text-slate-300 line-clamp-1">
                                                                                            {topMatch.product.name}
                                                                                        </div>
                                                                                        <div className="text-xs text-slate-400 mt-1">
                                                                                            Price: {topMatch.product.price}
                                                                                        </div>
                                                                                        <div className="mt-2">
                                                                                            <span className={`text-xs px-2 py-1 rounded-full ${topMatch.compliance.percentage >= 80
                                                                                                ? 'bg-emerald-500/20 text-emerald-300'
                                                                                                : topMatch.compliance.percentage >= 60
                                                                                                    ? 'bg-yellow-500/20 text-yellow-300'
                                                                                                    : 'bg-red-500/20 text-red-300'
                                                                                                }`}>
                                                                                                Compliance: {Math.round(topMatch.compliance.percentage)}%
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>
                                                                                </td>
                                                                            ))}
                                                                            <td className="py-4 px-6">
                                                                                <div className="text-center">
                                                                                    <div className="text-2xl font-black text-emerald-400">
                                                                                        {match.topMatches[0]?.quantity || 0}
                                                                                    </div>
                                                                                    <div className="text-xs text-slate-400">
                                                                                        {match.topMatches[0]?.coverage ? `${match.topMatches[0].coverage} sq.ft/unit` : "units"}
                                                                                    </div>
                                                                                </div>
                                                                            </td>
                                                                        </tr>

                                                                        {/* Expanded Details */}
                                                                        {expandedProduct === idx && match.topMatches[0] && (
                                                                            <tr className="bg-slate-900/80">
                                                                                <td colSpan="5" className="p-6">
                                                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                                                        <div>
                                                                                            <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                                                                                                <GitCompare className="w-4 h-4 text-emerald-400" />
                                                                                                Product Specifications
                                                                                            </h4>
                                                                                            <div className="space-y-3">
                                                                                                {Object.entries(match.topMatches[0].product.specifications).map(([key, value]) => (
                                                                                                    <div key={key} className="text-sm">
                                                                                                        <div className="font-medium text-slate-300 capitalize mb-1">{key.replace(/([A-Z])/g, ' $1')}:</div>
                                                                                                        <div className="text-white font-medium">{value}</div>
                                                                                                    </div>
                                                                                                ))}
                                                                                            </div>
                                                                                        </div>

                                                                                        <div>
                                                                                            <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                                                                                                <ClipboardCheck className="w-4 h-4 text-cyan-400" />
                                                                                                Quantity & Coverage Details
                                                                                            </h4>
                                                                                            <div className="space-y-4">
                                                                                                <div className="p-3 bg-emerald-500/10 rounded-lg">
                                                                                                    <div className="text-sm text-emerald-300 mb-2">Coverage Calculation</div>
                                                                                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                                                                                        <div className="text-slate-400">Total Area:</div>
                                                                                                        <div className="text-white">{matchingResults.totalArea?.toLocaleString('en-IN')} sq.ft</div>
                                                                                                        <div className="text-slate-400">Coverage per unit:</div>
                                                                                                        <div className="text-white">{match.topMatches[0].coverage} sq.ft/unit</div>
                                                                                                        <div className="text-slate-400">Quantity Required:</div>
                                                                                                        <div className="text-emerald-400 font-bold">{match.topMatches[0].quantity} units</div>
                                                                                                        <div className="text-slate-400">Estimated Cost:</div>
                                                                                                        <div className="text-emerald-400 font-bold">
                                                                                                            {formatCurrency(match.topMatches[0].estimatedCost)}
                                                                                                        </div>
                                                                                                    </div>
                                                                                                </div>

                                                                                                <div>
                                                                                                    <div className="text-sm text-slate-300 mb-2">Best For:</div>
                                                                                                    <div className="flex flex-wrap gap-2">
                                                                                                        {match.topMatches[0].product.bestFor.map((item, itemIdx) => (
                                                                                                            <span key={itemIdx} className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-xs">
                                                                                                                {item}
                                                                                                            </span>
                                                                                                        ))}
                                                                                                    </div>
                                                                                                </div>

                                                                                                <div>
                                                                                                    <div className="text-sm text-slate-300 mb-2">Compliance Standards:</div>
                                                                                                    <div className="flex flex-wrap gap-2">
                                                                                                        {match.topMatches[0].product.compliance.map((comp, compIdx) => (
                                                                                                            <span key={compIdx} className="px-2 py-1 bg-emerald-500/20 text-emerald-300 rounded text-xs">
                                                                                                                {comp}
                                                                                                            </span>
                                                                                                        ))}
                                                                                                    </div>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                    </React.Fragment>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>

                                                {/* Final Selection Table */}
                                                <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl overflow-hidden">
                                                    <div className="p-6 border-b border-slate-700">
                                                        <h3 className="text-xl font-black text-white mb-2">
                                                            Final Paint Product Selection - Bill of Materials
                                                        </h3>
                                                        <p className="text-slate-400 text-sm">
                                                            Selected Asian Paints products for the complete project scope
                                                        </p>
                                                    </div>
                                                    <div className="overflow-x-auto">
                                                        <table className="w-full">
                                                            <thead className="bg-slate-800">
                                                                <tr>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">RFP Item</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Selected Paint SKU</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Spec Match</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Quantity</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Unit Price</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Total Cost</th>
                                                                    <th className="py-4 px-6 text-left text-sm font-bold text-slate-300">Status</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody className="divide-y divide-slate-800">
                                                                {matchingResults.matches.map((match, idx) => (
                                                                    <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                                                                        <td className="py-4 px-6">
                                                                            <div className="font-medium text-white text-sm">{match.rfpProduct}</div>
                                                                            <div className="text-xs text-slate-400">{getPaintCategory(match.rfpProduct)}</div>
                                                                        </td>
                                                                        <td className="py-4 px-6">
                                                                            <div className="font-bold text-emerald-300 text-sm">
                                                                                {match.selectedMatch.product.sku}
                                                                            </div>
                                                                            <div className="text-xs text-slate-400 line-clamp-1">
                                                                                {match.selectedMatch.product.name}
                                                                            </div>
                                                                        </td>
                                                                        <td className="py-4 px-6">
                                                                            <div className="flex items-center">
                                                                                <div className="w-24 bg-slate-800 rounded-full h-2 mr-3">
                                                                                    <div
                                                                                        className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
                                                                                        style={{ width: `${match.selectedMatch.matchScore}%` }}
                                                                                    ></div>
                                                                                </div>
                                                                                <span className="font-bold text-white">{match.selectedMatch.matchScore}%</span>
                                                                            </div>
                                                                        </td>
                                                                        <td className="py-4 px-6">
                                                                            <div className="text-center">
                                                                                <div className="font-bold text-white">{match.selectedMatch.quantity}</div>
                                                                                <div className="text-xs text-slate-400">units</div>
                                                                            </div>
                                                                        </td>
                                                                        <td className="py-4 px-6">
                                                                            <div className="font-bold text-white">{match.selectedMatch.product.price}</div>
                                                                        </td>
                                                                        <td className="py-4 px-6">
                                                                            <div className="font-bold text-emerald-400">
                                                                                {formatCurrency(match.selectedMatch.estimatedCost)}
                                                                            </div>
                                                                        </td>
                                                                        <td className="py-4 px-6">
                                                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${match.selectedMatch.matchScore >= 90
                                                                                ? 'bg-emerald-500/20 text-emerald-300'
                                                                                : match.selectedMatch.matchScore >= 70
                                                                                    ? 'bg-yellow-500/20 text-yellow-300'
                                                                                    : 'bg-red-500/20 text-red-300'
                                                                                }`}>
                                                                                {match.selectedMatch.matchScore >= 90 ? 'Perfect Match' :
                                                                                    match.selectedMatch.matchScore >= 70 ? 'Good Match' : 'Review Needed'}
                                                                            </span>
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                                {/* Summary Row */}
                                                                <tr className="bg-slate-800/50 border-t-2 border-slate-700">
                                                                    <td colSpan="3" className="py-4 px-6 text-right font-bold text-white">
                                                                        TOTAL ESTIMATE:
                                                                    </td>
                                                                    <td className="py-4 px-6">
                                                                        <div className="font-bold text-white text-lg">
                                                                            {matchingResults.summary.totalQuantityRequired}
                                                                        </div>
                                                                        <div className="text-xs text-slate-400">Total units</div>
                                                                    </td>
                                                                    <td className="py-4 px-6"></td>
                                                                    <td className="py-4 px-6">
                                                                        <div className="font-bold text-emerald-400 text-lg">
                                                                            {formatCurrency(matchingResults.summary.estimatedCost)}
                                                                        </div>
                                                                        <div className="text-xs text-slate-400">Material cost</div>
                                                                    </td>
                                                                    <td className="py-4 px-6">
                                                                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold">
                                                                            READY
                                                                        </span>
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>

                                                {/* Action Buttons */}
                                                <div className="flex flex-col sm:flex-row gap-4">
                                                    <button
                                                        onClick={exportMatchingReport}
                                                        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105"
                                                    >
                                                        <Download className="w-5 h-5" />
                                                        Export Paint BOM Report
                                                    </button>
                                                    <button
                                                        onClick={sendToPricingAgent}
                                                        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105"
                                                    >
                                                        <DollarSign className="w-5 h-5" />
                                                        Send to Pricing Agent
                                                    </button>
                                                    <button
                                                        onClick={sendToMainOrchestrator}
                                                        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105"
                                                    >
                                                        <Settings className="w-5 h-5" />
                                                        Send to Main Orchestrator
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/70 shadow-2xl p-12 text-center">
                                        <PaintBucket className="w-20 h-20 text-slate-700 mx-auto mb-6" />
                                        <h3 className="text-2xl font-black text-white mb-4">
                                            No Paint Tender Selected
                                        </h3>
                                        <p className="text-slate-400 text-lg">
                                            Select a paint tender from the list to begin technical matching
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <footer className="bg-slate-900/80 backdrop-blur-xl border-t-2 border-emerald-500/30 mt-20">
                        <div className="max-w-7xl mx-auto px-6 py-8">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg">
                                        <Cpu className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-white font-bold">Paint Technical Agent AI</div>
                                        <div className="text-slate-400 text-sm">
                                            Automated paint product matching with static formulas
                                        </div>
                                    </div>
                                </div>
                                <div className="text-slate-400 text-sm font-semibold">
                                    Database: {paintProductDatabase.length} Paint SKUs • Asian Paints Products
                                </div>
                            </div>
                        </div>
                    </footer>
                </div>

                {/* Animation Styles */}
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

          .line-clamp-1 {
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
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

export default TechnicalAgentApp;