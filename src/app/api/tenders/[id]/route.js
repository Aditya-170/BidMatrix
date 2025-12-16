// app/api/tenders/[id]/route.js
import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Tender from '@/models/Tender';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const tender = await Tender.findById(params.id).lean();

    if (!tender) {
      return NextResponse.json(
        { success: false, error: 'Tender not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: tender
    });
  } catch (error) {
    console.error('❌ Error fetching tender:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}