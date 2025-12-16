// models/Tender.js
import mongoose from 'mongoose';

const TenderSchema = new mongoose.Schema(
  {
    tenderId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    issuedBy: {
      company: { type: String, required: true },
      address: { type: String, required: true },
    },
    scopeOfWork: {
      summary: { type: String, required: true },
      items: [{ type: String, required: true }],
      // NEW: explicit numeric area details (optional for backward compatibility)
      builtUpAreaSqFt: { type: Number, required: false },
      internalAreaSqFt: { type: Number, required: false },
      externalAreaSqFt: { type: Number, required: false },
      numberOfBlocks: { type: Number, required: false },
      floorCount: { type: Number, required: false },
    },
    eligibilityCriteria: {
      gstRequired: { type: Boolean, default: true },
      minExperience: { type: Number, required: true },
      minTurnover: { type: Number, required: true },
      turnoverPeriod: { type: Number, required: true },
    },
    schedule: {
      issueDate: { type: Date, required: true },
      preBidMeetingDate: { type: Date, required: true },
      submissionDeadline: { type: Date, required: true },
      openingDate: { type: Date, required: true },
    },
    technicalSpecs: {
      products: [{ type: String, required: true }],
      surfacePreparation: [{ type: String, required: true }],
      qualityStandards: [{ type: String, required: true }],
    },
    commercial: {
      emdAmount: { type: Number, required: true },
      contractValue: {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
      },
      paymentTerms: {
        advance: { type: Number, required: true },
        milestone: { type: Number, required: true },
        balance: { type: Number, required: true },
      },
    },
    completionPeriod: {
      value: { type: Number, required: true },
      unit: { type: String, required: true },
    },
    warrantyPeriod: { type: Number, required: true },
    location: { type: String, required: true },
    category: { type: String, required: true },
    status: { type: String, default: 'active' },
    priority: { type: String, enum: ['high', 'medium', 'low'], default: 'low' },
  },
  { timestamps: true }
);

export default mongoose.models.Tender || mongoose.model('Tender', TenderSchema);
