import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: { type: String, enum: ['Hot', 'Cold', 'Bakes'], required: true },
  price: { type: Number, required: true, min: 0 },
  note: String,
  layers: { type: [Number], default: undefined }, // espresso, milk, foam (% of cup)
  position: Number,
});

export default mongoose.model('MenuItem', menuItemSchema);
