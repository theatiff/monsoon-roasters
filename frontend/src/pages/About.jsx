import Art from '../components/Art.jsx';

export default function About() {
  return (
    <>
      <section>
        <h2>About us</h2>
        <p>Monsoon Roasters is a neighbourhood café for slow mornings, study sessions and long catch-ups. We roast in small batches and make every cup to order.</p>
        <h3>What you can expect</h3>
        <p>Freshly ground beans, plant milk options, daily bakes and a calm corner to sit in.</p>
      </section>
      <section className="story">
        <h2>From hill to cup</h2>
        <p>Our house blend leans on Monsooned Malabar, beans left open to the humid coastal winds until they swell and mellow. The result is earthy, low in acidity and lovely with milk.</p>
      </section>
      <section>
        <h2>Our space</h2>
        <div className="grid">
        <article><Art kind="bean" /><h3>The roast corner</h3>
        <p>Small batches, so the beans stay fresh and full of aroma.</p>
        </article>
        <article><Art kind="hot" /><h3>The counter</h3>
        <p>Every cup is ground and brewed after you order it.</p>
        </article>
        <article><Art kind="bake" /><h3>The bake shelf</h3>
        <p>Croissants and buns to go with whatever you are drinking.</p>
        </article>
        </div>
      </section>
      <section>
        <h2>From bean to cup</h2>
        <ol>
        <li><b>Harvest.</b> Ripe coffee cherries are picked from shaded hill farms.</li>
        <li><b>Process.</b> The seeds are dried; Malabar beans also rest in monsoon air.</li>
        <li><b>Roast.</b> Heat develops sweetness, body and aroma.</li>
        <li><b>Brew.</b> We match the grind to each method.</li>
        </ol>
      </section>
    </>
  );
}
