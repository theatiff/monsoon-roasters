import { useState } from 'react';
import Art from '../components/Art.jsx';
import { api } from '../api.js';

const EMPTY = { name: '', date: '', time: '', guests: '2 guests' };

export default function Book() {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const today = new Date().toLocaleDateString('en-CA');
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    try {
      await api('/api/bookings', form);
      setMessage('Your table is booked.');
      setForm(EMPTY);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <>
      <section>
        <h2>Book a table</h2>
        <form onSubmit={submit}>
          <input required aria-label="Your name" placeholder="Your name" value={form.name} onChange={set('name')} />
          <input required type="date" aria-label="Date" min={today} value={form.date} onChange={set('date')} />
          <input required type="time" aria-label="Time" min="08:00" max="22:00" value={form.time} onChange={set('time')} />
          <select aria-label="Guests" value={form.guests} onChange={set('guests')}>
            <option>2 guests</option><option>1 guest</option><option>4 guests</option><option>6 guests</option>
          </select>
          <button>Book table</button>
          <p role="status">{message}</p>
        </form>
      </section>
      <section>
        <h2>Good to know</h2>
        <div className="grid">
        <article><Art kind="hot" /><h3>Small groups</h3>
        <p>Pick up to 6 guests in the booking form.</p>
        </article>
        <article><Art kind="bake" /><h3>Celebrations</h3>
        <p>Email us about cakes and larger gatherings.</p>
        </article>
        <article><Art kind="bean" /><h3>Running late?</h3>
        <p>Let us know by email so we can plan your table.</p>
        </article>
        </div>
      </section>
    </>
  );
}
