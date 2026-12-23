import mongoose from 'mongoose';
import { readFile } from 'node:fs/promises';
import MenuItem from '../models/MenuItem.js';

export async function connectDB(uri) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log('MongoDB connected');

  // Fill the menu the first time the app runs
  if ((await MenuItem.countDocuments()) === 0) {
    const items = JSON.parse(await readFile(new URL('../data/menu.json', import.meta.url)));
    await MenuItem.insertMany(items.map((item, position) => ({ ...item, position })));
    console.log(`Added ${items.length} menu items`);
  }
}
