import { Router } from 'express';
import MenuItem from '../models/MenuItem.js';
import Order from '../models/Order.js';
import Counter from '../models/Counter.js';
import { text } from '../utils.js';

const router = Router();
const MILK = { 'Dairy milk': 0, 'Oat milk': 40, 'Almond milk': 40, 'No milk': 0 };
const SUGAR = ['Regular sugar', 'Less sugar', 'No sugar'];

router.post('/', async (req, res) => {
  const { items, who, mode, code } = req.body || {};
  if (!text(who) || !Array.isArray(items) || !items.length || items.length > 30)
    return res.status(400).json({ error: 'Add items and enter a name or table number.' });

  // Prices always come from the database, never from the browser
  const menu = new Map((await MenuItem.find().lean()).map((m) => [String(m._id), m]));
  let sub = 0;
  const lines = [];
  for (const it of items) {
    const m = it && menu.get(String(it.id));
    if (!m || !Number.isInteger(it.q) || it.q < 1 || it.q > 50)
      return res.status(400).json({ error: 'Invalid item in cart.' });
    let price = m.price;
    const options = [];
    if (m.category !== 'Bakes') {
      if (it.large) price += 50;
      options.push(it.large ? 'Large' : 'Regular');
      if (m.layers?.[1] && Object.hasOwn(MILK, it.milk)) {
        price += MILK[it.milk];
        options.push(it.milk);
      }
      if (SUGAR.includes(it.sugar)) options.push(it.sugar);
    }
    sub += price * it.q;
    lines.push({ name: m.name, options, price, q: it.q });
  }
  const off = text(code).toUpperCase() === 'WELCOME10' ? Math.round(sub * 0.1) : 0;
  const total = sub - off + Math.round((sub - off) * 0.05);

  const counter = await Counter.findByIdAndUpdate('order', { $inc: { value: 1 } }, { new: true, upsert: true });
  const order = await Order.create({
    number: 100 + counter.value,
    who: text(who),
    mode: mode === 'Dine in' ? 'Dine in' : 'Takeaway',
    lines,
    total,
  });
  res.status(201).json({ id: order.number, total });
});

// Status is simulated from the order's age
router.get('/:id', async (req, res) => {
  const number = Number(req.params.id);
  const order = Number.isInteger(number) && (await Order.findOne({ number }).lean());
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  const age = Date.now() - order.createdAt;
  res.json({ status: age < 4000 ? 'received' : age < 8000 ? 'being brewed' : 'ready' });
});

export default router;
