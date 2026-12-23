import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    guests: String,
  },
  { timestamps: true },
);

export default mongoose.model('Booking', bookingSchema);
