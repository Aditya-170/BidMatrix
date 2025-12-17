import { NextResponse } from 'next/server';

// In-memory storage for demo (use database in production)
let pricingDataStore = null;

export async function POST(request) {
  try {
    const data = await request.json();
    pricingDataStore = {
      ...data,
      receivedAt: new Date().toISOString()
    };
    
    return NextResponse.json({ 
      success: true, 
      message: 'Pricing data received successfully',
      data: pricingDataStore 
    });
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}

export async function GET(request) {
  return NextResponse.json({ 
    success: true, 
    data: pricingDataStore,
    receivedAt: pricingDataStore?.receivedAt 
  });
}