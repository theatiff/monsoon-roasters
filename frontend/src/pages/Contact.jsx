import Art from '../components/Art.jsx';

export default function Contact() {
  return (
    <>
      <section>
        <h2>Contact us</h2>
        <p>12 Garden Road, Northeast<br />Atif@example.com<br />Open daily, 8 am to 10 pm</p>
        <h3 style={{ marginTop: 28 }}>Common questions</h3>
        <details><summary>Do you have plant milk?</summary>
        <p>Yes, oat and almond milk for ₹40 extra.</p>
        </details>
        <details><summary>Can I order takeaway?</summary>
        <p>Yes, choose Takeaway in your cart.</p>
        </details>
        <details><summary>How does the stamp card work?</summary>
        <p>Each drink earns one stamp, and 8 stamps earn a free coffee.</p>
        </details>
      </section>
      <section>
        <h2>Plan your visit</h2>
        <div className="grid">
        <article><Art kind="hot" /><h3>Hours</h3>
        <p>Every day, 8 am to 10 pm.</p>
        </article>
        <article><Art kind="bean" /><h3>Email</h3>
        <p>Atif@example.com</p>
        </article>
        <article><Art kind="bake" /><h3>Address</h3>
        <p>12 Garden Road, Northeast.</p>
        </article>
        </div>
      </section>
    </>
  );
}
