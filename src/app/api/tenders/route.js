// app/api/tenders/route.js
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Tender from '@/models/tender';

const generateTenderId = () => {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(Math.random() * 90000) + 10000;
  return `AP/TND/${year}/${randomNum}`;
};

const generateMockTender = () => {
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

  // NEW: area, blocks, floors (numeric)
  const builtUpAreaSqFt = Math.floor(Math.random() * 80000) + 20000; // 20k–100k
  const numberOfBlocks = Math.floor(Math.random() * 6) + 2;         // 2–7 blocks
  const floorCount = Math.floor(Math.random() * 10) + 4;            // 4–13 floors

  const internalAreaSqFt = Math.round(builtUpAreaSqFt * 0.7);
  const externalAreaSqFt = Math.round(builtUpAreaSqFt * 0.5);

  return {
    tenderId: generateTenderId(),
    title: `Supply and Application of Paints for ${project} - ${location}`,
    issuedBy: {
      company: 'Asian Paints Limited',
      address:
        'Asian Paints House, 6A, Shantinagar, Santacruz (E), Mumbai – 400055, India',
    },
    scopeOfWork: {
      // keep human-readable text but now backed by numeric fields
      summary: `Complete painting and coating services for ${project.toLowerCase()} having approx. ${builtUpAreaSqFt.toLocaleString(
        'en-IN'
      )} sq.ft built-up area across ${numberOfBlocks} blocks and ${floorCount} floors.`,
      items: [
        `Internal walls / ceilings approx. ${internalAreaSqFt.toLocaleString(
          'en-IN'
        )} sq.ft.`,
        `External façade / podium / parapets approx. ${externalAreaSqFt.toLocaleString(
          'en-IN'
        )} sq.ft.`,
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
      issueDate,
      preBidMeetingDate: preBidDate,
      submissionDeadline,
      openingDate,
    },
    technicalSpecs: {
      products: ['Interior Emulsion', 'Exterior Emulsion', 'Primer', 'Putty', category],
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
    priority:
      daysUntilDue <= 15 ? 'high' : daysUntilDue <= 45 ? 'medium' : 'low',
  };
};

// GET /api/tenders?days=90
export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const days = Number(searchParams.get('days') || 90);

    const now = new Date();
    const maxDate = new Date();
    maxDate.setDate(now.getDate() + days);

    const tenders = await Tender.find({
      'schedule.submissionDeadline': { $gte: now, $lte: maxDate },
    }).sort({ 'schedule.submissionDeadline': 1 });

    return NextResponse.json({ success: true, data: tenders });
  } catch (err) {
    console.error('GET /api/tenders error:', err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}

// POST /api/tenders
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json().catch(() => ({}));
    const payload = Object.keys(body).length ? body : generateMockTender();

    const tender = await Tender.create(payload);

    return NextResponse.json({ success: true, data: tender });
  } catch (err) {
    console.error('POST /api/tenders error:', err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
