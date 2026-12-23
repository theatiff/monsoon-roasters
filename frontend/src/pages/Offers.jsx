import Art from '../components/Art.jsx';

export default function Offers({ stamps }) {
  return (
    <>
      <section>
        <h2>Offers</h2>
        <p>Use code <b>WELCOME10</b> in your cart for 10% off your order.</p>
      </section>
      <section>
        <h2>Stamp card</h2>
        <p>Each drink you order earns a stamp. Collect 8 for a free coffee.</p>
        <p id="stamps">{'●'.repeat(stamps % 8) + '○'.repeat(8 - (stamps % 8))}</p>
        {stamps >= 8 && <p>Free coffees earned: {Math.floor(stamps / 8)}. Show this at the counter.</p>}
      </section>
      <section>
        <h2>Pair it up</h2>
        <div className="grid">
        <article><Art kind="hot" /><h3>Morning pair</h3>
        <p>Cappuccino with a butter croissant.</p>
        </article>
        <article><Art kind="cold" /><h3>Afternoon cooler</h3>
        <p>Cold brew with a cinnamon bun.</p>
        </article>
        <article><Art kind="bake" /><h3>Sweet break</h3>
        <p>Iced mocha with a bun to share.</p>
        </article>
        </div>
      </section>
    </>
  );
}
