// models/PricingModel.js - SIMPLIFIED VERSION
import mongoose from 'mongoose';

const pricingSchema = new mongoose.Schema({
  bid_id: {
    type: String,
    unique: false,
    index: false,
    default: function() {
      const timestamp = Date.now();
      const random = Math.floor(Math.random() * 1000);
      return `BID-AP-${timestamp}-${random}`;
    }
  },
  tender_id: {
    type: String,
    required: true,
    index: true
  },
  tender_name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  price_per_sqft: {
    type: Number,
    required: false,
    min: 0
  },
  total_area: {
    type: Number,
    required: false,
    min: 1
  },
  
  // Cost Breakdown
  cost_breakdown: {
    materials: { type: Number, default: 0 },
    services: { type: Number, default: 0 },
    tests: { type: Number, default: 0 },
    direct_cost: { type: Number, default: 0 },
    profit_margin: { type: Number, default: 25 },
    discount_rate: { type: Number, default: 15 }
  },
  
  // Products
  selected_products: [{
    rfp_product: String,
    sku: String,
    product_name: String,
    quantity: Number,
    unit_price: String,
    total_cost: Number,
    match_score: Number,
    selected_from: String
  }],
  
  // Status
  status: {
    type: String,
    enum: ['draft',  'approved', 'rejected', 'won', 'lost'],
    default: 'draft'
  },
  
  // Project Info
  project_type: { type: String, default: 'Commercial' },
  location: { type: String, default: 'Bangalore' },
  company: { type: String, default: 'Asian Paints' },
  
  // Metadata
  created_by: { type: String, default: 'pricing_agent' },
  notes: String,
  assumptions: [String],
  reference_number: String,
  project_code: String
  
}, {
  timestamps: true // This handles createdAt and updatedAt automatically
});



const PricingModel = mongoose.models.Pricing || mongoose.model('Pricing', pricingSchema);

export default PricingModel;