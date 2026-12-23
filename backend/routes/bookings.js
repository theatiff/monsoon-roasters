import { Router } from 'express';
import Booking from '../models/Booking.js';
import { text } from '../utils.js';

const router = Router();

router.post('/', async (req, res) => {
  const { name, date, time, guests } = req.body || {};
  if (!text(name) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time) || time < '08:00' || time > '22:00')
    return res.status(400).json({ error: 'Check your name, date and time (8 am to 10 pm).' });
  await Booking.create({ name: text(name), date, time, guests: text(guests) });
  res.status(201).json({ ok: true });
});

export default router;
