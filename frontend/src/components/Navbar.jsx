export default function Navbar({ page, count, onCart }) {
  return (
    <nav>
      <b><a href="#home">Monsoon Roasters</a></b>
      <a href="#contact" aria-current={page === 'contact' ? 'page' : undefined}>Contact</a>
      <button onClick={onCart}>Cart ({count})</button>
    </nav>
  );
}
