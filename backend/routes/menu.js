import { Router } from 'express';
import MenuItem from '../models/MenuItem.js';

const router = Router();

router.get('/', async (req, res) => {
  res.json(await MenuItem.find().sort('position').lean());
});

export default router;
