import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Cart({ open, onClose, lines, onChange, onOrdered }) {
  const [mode, setMode] = useState('Takeaway');
  const [who, setWho] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [order, setOrder] = useState(null);

  const sub = lines.reduce((t, l) => t + l.price * l.q, 0);
  const off = code.trim().toUpperCase() === 'WELCOME10' ? Math.round(sub * 0.1) : 0;
  const tax = Math.round((sub - off) * 0.05);

  // Ask the server for the order status until it is ready
  useEffect(() => {
    if (!order) return;
    let timer;
    let stopped = false;
    async function check() {
      try {
        const { status } = await api(`/api/orders/${order.id}`);
        if (stopped) return;
        setMessage(`Order #${order.id} (₹${order.total}) is ${status}.`);
        if (status === 'ready') return;
      } catch (e) {
        if (stopped) return;
        setMessage(e.message);
      }
      timer = setTimeout(check, 2000);
    }
    check();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [order]);

  async function placeOrder() {
    if (!lines.length) return;
    setBusy(true);
    try {
      const items = lines.map(({ id, q, large, milk, sugar }) => ({ id, q, large, milk, sugar }));
      const placed = await api('/api/orders', { who, mode, code, items });
      onOrdered(lines);
      setOrder(placed);
    } catch (e) {
      setOrder(null);
      setMessage(e.message);
    }
    setBusy(false);
  }

  return (
    <aside className={open ? 'open' : ''} aria-label="Cart">
      <h3>Your cart</h3>
      {!lines.length && <p>Your cart is empty. Add something from the menu.</p>}
      {lines.map((l) => (
        <div className="line" key={l.label}>
          <span>{l.label} × {l.q}</span>
          <span>
            <button onClick={() => onChange(l.label, -1)} aria-label="Remove one">−</button>{' '}
            <button onClick={() => onChange(l.label, 1)} aria-label="Add one">+</button>
          </span>
        </div>
      ))}
      <select aria-label="Order type" value={mode} onChange={(e) => setMode(e.target.value)}>
        <option>Takeaway</option><option>Dine in</option>
      </select>
      <input placeholder="Name or table number" aria-label="Name or table number" value={who} onChange={(e) => setWho(e.target.value)} />
      <input placeholder="Offer code (try WELCOME10)" aria-label="Offer code" value={code} onChange={(e) => setCode(e.target.value)} />
      <p>
        Subtotal ₹{sub}<br />Discount ₹{off}<br />GST (5%) ₹{tax}<br /><b>Total ₹{sub - off + tax}</b>
      </p>
      <p>
        <button onClick={placeOrder} disabled={busy}>Place order</button> <button onClick={onClose}>Close</button>
      </p>
      <p role="status">{message}</p>
    </aside>
  );
}
