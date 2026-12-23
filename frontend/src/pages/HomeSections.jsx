import Art from '../components/Art.jsx';

export default function HomeSections() {
  return (
    <>
      <section>
        <h2>House favourites</h2>
        <div className="grid">
        <article><Art kind="hot" /><h3>South Indian filter coffee</h3>
        <p>Strong decoction, frothy milk and a proper steel-tumbler feel.</p>
        </article>
        <article><Art kind="cold" /><h3>Cold brew</h3>
        <p>Steeped for 18 hours for a smooth, mellow glass.</p>
        </article>
        <article><Art kind="bake" /><h3>Cinnamon bun</h3>
        <p>Soft, sticky and best eaten warm.</p>
        </article>
        </div>
      </section>
      <section>
        <h2>Your kind of visit</h2>
        <div className="grid">
        <article><Art kind="bean" /><h3>Work or study</h3>
        <p>Settle into a quiet corner with a long latte.</p>
        </article>
        <article><Art kind="hot" /><h3>Catch up</h3>
        <p>Share a table, a pot of coffee and a plate of bakes.</p>
        </article>
        <article><Art kind="cold" /><h3>Grab and go</h3>
        <p>Order from your cart and pick it up at the counter.</p>
        </article>
        </div>
      </section>
      <section>
        <h2>Our menu</h2>
        <p>Made to order, with your choice of size, milk and sugar.</p>
        <div className="grid">
        <article><Art kind="hot" /><h3>Hot coffee</h3>
        <p>Espresso ₹140<br />South Indian filter ₹160<br />Cappuccino ₹210<br />Caffè latte ₹230</p>
        </article>
        <article><Art kind="cold" /><h3>Cold drinks</h3>
        <p>Cold brew ₹240<br />Iced latte ₹240<br />Iced mocha ₹260</p>
        </article>
        <article><Art kind="bake" /><h3>Fresh bakes</h3>
        <p>Banana bread ₹170<br />Butter croissant ₹180<br />Cinnamon bun ₹190<br />Chocolate brownie ₹200</p>
        </article>
        </div>
        <p><a className="btn" href="#menu">See the full menu</a></p>
      </section>
      <section>
        <h2>About us</h2>
        <div className="grid">
        <article><Art kind="bean" /><h3>Our beans</h3>
        <p>Monsooned Malabar leads the house blend: earthy, mellow and low in acidity.</p>
        </article>
        <article><Art kind="hot" /><h3>Our roast</h3>
        <p>Small batches keep the aroma fresh, and every cup is made to order.</p>
        </article>
        <article><Art kind="bake" /><h3>Our space</h3>
        <p>A calm corner for study or catch-ups, with daily bakes.</p>
        </article>
        </div>
        <p><a className="btn" href="#about">Read our full story</a></p>
      </section>
      <section>
        <h2>Brew guide</h2>
        <div className="grid">
        <article><Art kind="hot" /><h3>South Indian filter</h3>
        <p>Fine grind, about 15 minutes to drip, finished with hot milk.</p>
        </article>
        <article><Art kind="bean" /><h3>French press</h3>
        <p>15 g coarse coffee, 250 ml water, steep 4 minutes.</p>
        </article>
        <article><Art kind="cold" /><h3>Cold brew</h3>
        <p>Coarse grounds in cold water, chilled for 16 to 18 hours.</p>
        </article>
        </div>
        <p><a className="btn" href="#brew">See all brewing tips</a></p>
      </section>
      <section>
        <h2>Offers and stamp card</h2>
        <div className="grid">
        <article><Art kind="cold" /><h3>10% off</h3>
        <p>Enter WELCOME10 in your cart.</p>
        </article>
        <article><Art kind="bean" /><h3>Stamp card</h3>
        <p>One stamp per drink. 8 stamps earn a free coffee.</p>
        </article>
        <article><Art kind="bake" /><h3>Good pairs</h3>
        <p>Cappuccino with a croissant, or cold brew with a cinnamon bun.</p>
        </article>
        </div>
        <p><a className="btn" href="#offers">View all offers</a></p>
      </section>
      <section>
        <h2>Book a table</h2>
        <div className="grid">
        <article><Art kind="hot" /><h3>Small groups</h3>
        <p>Tables for 1 to 6 guests.</p>
        </article>
        <article><Art kind="bean" /><h3>Any day</h3>
        <p>Choose a time between 8 am and 10 pm.</p>
        </article>
        <article><Art kind="bake" /><h3>Celebrations</h3>
        <p>Email us first about cakes or larger gatherings.</p>
        </article>
        </div>
        <p><a className="btn" href="#book">Go to booking</a></p>
      </section>
      <section>
        <h2>Visit us</h2>
        <ul>
        <li><b>Hours:</b> every day, 8 am to 10 pm.</li>
        <li><b>Address:</b> 12 Garden Road, Northeast.</li>
        <li><b>Email:</b>Atif@example.com</li>
        <li><b>Good to know:</b> takeaway, dine in, oat and almond milk.</li>
        </ul>
        <p><a className="btn" href="#contact">Contact and common questions</a></p>
      </section>
    </>
  );
}
