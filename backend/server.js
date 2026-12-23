import 'dotenv/config';
import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { connectDB } from './config/db.js';
import menuRoutes from './routes/menu.js';
import orderRoutes from './routes/orders.js';
import bookingRoutes from './routes/bookings.js';

const PORT = process.env.PORT || 5000;
const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/monsoon_roasters';

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/bookings', bookingRoutes);

// After "npm run build", the backend also serves the React site
const dist = fileURLToPath(new URL('../frontend/dist', import.meta.url));
if (existsSync(dist)) app.use(express.static(dist));

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ error: 'Something went wrong. Try again.' });
});

try {
  await connectDB(URI);
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  console.error('Start MongoDB, or set MONGODB_URI in backend/.env');
  process.exit(1);
}
