import mongoose from 'mongoose';

// Gives orders short, readable numbers: 101, 102, ...
const counterSchema = new mongoose.Schema({ _id: String, value: Number });

export default mongoose.model('Counter', counterSchema);
