import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import PricingModel from '@/models/pricingModel';
// import PricingModel from '@/models/PricingModel';

export async function GET(request, { params }) {
  try {
    await connectDB();
    
    const { id } = params;
    
    const bid = await PricingModel.findById(id).lean();
    
    if (!bid) {
      return NextResponse.json({
        success: false,
        error: 'Bid not found'
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      data: bid
    });
    
  } catch (error) {
    console.error('Error fetching bid:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch bid details'
    }, { status: 500 });
  }
}