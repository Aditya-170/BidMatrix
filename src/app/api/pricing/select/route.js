import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import PricingModel from '@/models/pricingModel';
// import PricingModel from '@/models/PricingModel';

export async function POST(request) {
  try {
    await connectDB();
    console.log('✅ Database connected for bid selection');
    
    const data = await request.json();
    console.log('📤 Received bid selection request:', data);
    
    // Validate required fields
    const { bid_id, status } = data;
    
    if (!bid_id || !status) {
      return NextResponse.json({
        success: false,
        error: 'Missing required fields: bid_id and status are required'
      }, { status: 400 });
    }
    
    // Validate status
    const validStatuses = ['draft',  'approved', 'rejected', 'won', 'lost'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({
        success: false,
        error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      }, { status: 400 });
    }
    
    // Find and update the bid
    const updatedBid = await PricingModel.findOneAndUpdate(
      { _id: bid_id },
      { 
        $set: { 
          status: status,
          last_modified_by: data.action_by || 'system',
          updated_at: new Date()
        },
        $push: {
          modification_history: {
            timestamp: new Date(),
            action: `status_change_to_${status}`,
            user: data.action_by || 'system',
            changes: { old_status: 'draft', new_status: status }
          }
        }
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedBid) {
      return NextResponse.json({
        success: false,
        error: 'Bid not found with the provided ID'
      }, { status: 404 });
    }
    
    console.log('✅ Bid status updated:', updatedBid._id, '->', status);
    
    return NextResponse.json({
      success: true,
      message: `Bid ${status} successfully`,
      data: {
        id: updatedBid._id,
        bid_id: updatedBid.bid_id,
        tender_id: updatedBid.tender_id,
        tender_name: updatedBid.tender_name,
        old_status: 'draft',
        new_status: updatedBid.status,
        updated_at: updatedBid.updated_at
      }
    }, { status: 200 });
    
  } catch (error) {
    console.error('❌ Error updating bid status:', error);
    console.error('Error details:', error.message);
    
    // Handle Mongoose errors
    if (error.name === 'CastError') {
      return NextResponse.json({
        success: false,
        error: 'Invalid bid ID format'
      }, { status: 400 });
    }
    
    if (error.name === 'ValidationError') {
      const errors = {};
      Object.keys(error.errors).forEach(key => {
        errors[key] = error.errors[key].message;
      });
      return NextResponse.json({
        success: false,
        error: 'Validation Failed',
        details: errors
      }, { status: 400 });
    }
    
    return NextResponse.json({
      success: false,
      error: 'Internal Server Error',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Failed to update bid status'
    }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const tenderId = searchParams.get('tender_id');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 50;
    
    // Build query
    const query = {};
    if (status) query.status = status;
    if (tenderId) query.tender_id = tenderId;
    
    // Get bids with pagination
    const bids = await PricingModel.find(query)
      .sort({ created_at: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select('-__v -modification_history')
      .lean();
    
    // Get counts by status for statistics
    const statusCounts = await PricingModel.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const total = await PricingModel.countDocuments(query);
    
    return NextResponse.json({
      success: true,
      data: bids,
      stats: statusCounts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
    
  } catch (error) {
    console.error('Error fetching bids:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch bids'
    }, { status: 500 });
  }
}