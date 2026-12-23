import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true, unique: true },
    who: { type: String, required: true },
    mode: { type: String, enum: ['Takeaway', 'Dine in'], default: 'Takeaway' },
    lines: [{ _id: false, name: String, options: [String], price: Number, q: Number }],
    total: { type: Number, required: true },
  },
  { timestamps: true },
);

export default mongoose.model('Order', orderSchema);
