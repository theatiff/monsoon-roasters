const COLOURS = ['#4a2413', '#c48a5a', '#f7e6cc'];

function openingStatus() {
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Kolkata' }).format(new Date()),
  );
  return hour >= 8 && hour < 22 ? 'Open now until 10 pm' : 'Closed now. We open at 8 am.';
}

export default function Hero({ drink }) {
  return (
    <section className="hero">
      <div>
        <h1>Slow coffee for rainy moods</h1>
        <p>Small-batch Indian beans, roasted for depth and poured with care. Pick a drink and watch it fill the cup.</p>
        <a className="btn" href="#menu">Order now</a>
        <p>{openingStatus()}</p>
      </div>
      <div>
        <div className="cupwrap">
          <span className="steam" /><span className="steam" /><span className="steam" />
          <div className="cup">
            {COLOURS.map((colour, i) => (
              <i key={colour} style={{ background: colour, height: `${drink?.layers?.[i] ?? 0}%` }} />
            ))}
          </div>
          <span className="handle" />
        </div>
        <p id="cupname" aria-live="polite">{drink?.name}</p>
      </div>
    </section>
  );
}
