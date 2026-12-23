import { useState } from 'react';
import Art from '../components/Art.jsx';

const ART = { Hot: 'hot', Cold: 'cold', Bakes: 'bake' };

export default function Menu({ items, error, onAdd, onHover }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const shown = items.filter(
    (x) => (category === 'All' || x.category === category) && `${x.name} ${x.note}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section>
      <h2>Menu</h2>
      <input id="q" type="search" placeholder="Search the menu" aria-label="Search the menu" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="tabs">
        {['All', 'Hot', 'Cold', 'Bakes'].map((t) => (
          <button key={t} className={t === category ? 'on' : ''} onClick={() => setCategory(t)}>{t}</button>
        ))}
      </div>
      {error && <p>{error}</p>}
      {!error && !shown.length && <p>{items.length ? 'Nothing matches. Try another word.' : 'Loading the menu…'}</p>}
      {shown.map((x) => (
        <div className="item" key={x._id} onMouseEnter={() => onHover(x)}>
          <span className="thumb"><Art kind={ART[x.category]} /></span>
          <div><h3>{x.name}</h3><p>{x.note}</p></div>
          <strong>₹{x.price}</strong>
          <button onClick={() => onAdd(x)}>Add</button>
        </div>
      ))}
    </section>
  );
}
