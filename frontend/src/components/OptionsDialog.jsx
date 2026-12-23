import { useEffect, useRef, useState } from 'react';

const MILK = { 'Dairy milk': 0, 'Oat milk': 40, 'Almond milk': 40, 'No milk': 0 };
const DEFAULTS = { size: 'Regular', milk: 'Dairy milk', sugar: 'Regular sugar' };

export default function OptionsDialog({ item, onAdd, onClose }) {
  const ref = useRef(null);
  const [choice, setChoice] = useState(DEFAULTS);
  const hasMilk = Boolean(item?.layers?.[1]);

  useEffect(() => {
    if (item) {
      setChoice(DEFAULTS);
      if (!ref.current.open) ref.current.showModal();
    } else if (ref.current.open) ref.current.close();
  }, [item]);

  const set = (key) => (e) => setChoice((c) => ({ ...c, [key]: e.target.value }));

  function submit(e) {
    e.preventDefault();
    const large = choice.size === 'Large';
    const options = [choice.size, ...(hasMilk ? [choice.milk] : []), choice.sugar];
    onAdd({
      id: item._id,
      label: `${item.name} (${options.join(', ')})`,
      price: item.price + (large ? 50 : 0) + (hasMilk ? MILK[choice.milk] : 0),
      drink: true,
      large,
      milk: choice.milk,
      sugar: choice.sugar,
    });
    onClose();
  }

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="dt">
      <form onSubmit={submit}>
        <h3 id="dt">{item?.name}</h3>
        <select aria-label="Size" value={choice.size} onChange={set('size')}>
          <option value="Regular">Regular</option>
          <option value="Large">Large (+₹50)</option>
        </select>
        {hasMilk && (
          <select aria-label="Milk" value={choice.milk} onChange={set('milk')}>
            {Object.entries(MILK).map(([name, extra]) => (
              <option key={name} value={name}>{name}{extra ? ` (+₹${extra})` : ''}</option>
            ))}
          </select>
        )}
        <select aria-label="Sugar" value={choice.sugar} onChange={set('sugar')}>
          <option>Regular sugar</option><option>Less sugar</option><option>No sugar</option>
        </select>
        <button>Add to cart</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </dialog>
  );
}
