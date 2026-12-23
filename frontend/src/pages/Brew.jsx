import Art from '../components/Art.jsx';

export default function Brew() {
  return (
    <>
      <section>
        <h2>Brew guide</h2>
        <div className="item"><div><h3>South Indian filter</h3>
        <p>2 tbsp grounds in the filter, add 100 ml near-boiling water, wait 15 minutes, then mix with hot milk.</p>
        </div></div><div className="item"><div><h3>French press</h3>
        <p>15 g coarse grounds, 250 ml water at about 93°C, steep 4 minutes, press slowly.</p>
        </div></div><div className="item"><div><h3>Cold brew</h3>
        <p>100 g coarse grounds in 800 ml cold water, chill for 16 to 18 hours, then strain.</p>
        </div></div>
      </section>
      <section>
        <h2>Choose your grind</h2>
        <div className="grid">
        <article><Art kind="bean" /><h3>Fine</h3>
        <p>For espresso and South Indian filters. Feels close to powder.</p>
        </article>
        <article><Art kind="bean" /><h3>Medium</h3>
        <p>For pour-over. Feels like table salt.</p>
        </article>
        <article><Art kind="bean" /><h3>Coarse</h3>
        <p>For French press and cold brew. Feels like rough sea salt.</p>
        </article>
        </div>
        <h3>Better coffee at home</h3>
        <ul>
        <li>Grind just before brewing.</li>
        <li>Start with 1 g of coffee for every 16 ml of water.</li>
        <li>Store beans airtight, away from heat and light.</li>
        </ul>
      </section>
    </>
  );
}
