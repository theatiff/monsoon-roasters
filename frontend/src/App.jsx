import { useEffect, useState } from 'react';
import { api } from './api.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Cart from './components/Cart.jsx';
import OptionsDialog from './components/OptionsDialog.jsx';
import HomeSections from './pages/HomeSections.jsx';
import Menu from './pages/Menu.jsx';
import About from './pages/About.jsx';
import Brew from './pages/Brew.jsx';
import Offers from './pages/Offers.jsx';
import Book from './pages/Book.jsx';
import Contact from './pages/Contact.jsx';

const PAGES = ['home', 'menu', 'about', 'brew', 'offers', 'book', 'contact'];
const currentPage = () => {
  const hash = window.location.hash.slice(1);
  return PAGES.includes(hash) ? hash : 'home';
};

function savedStamps() {
  try {
    return Number(localStorage.getItem('stamps')) || 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const [page, setPage] = useState(currentPage);
  const [moved, setMoved] = useState(false);
  const [menu, setMenu] = useState([]);
  const [menuError, setMenuError] = useState('');
  const [drink, setDrink] = useState(null);
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [choosing, setChoosing] = useState(null);
  const [stamps, setStamps] = useState(savedStamps);

  useEffect(() => {
    api('/api/menu')
      .then((items) => {
        setMenu(items);
        setDrink(items.find((x) => x.name === 'Cappuccino') ?? null);
      })
      .catch(() => setMenuError('The menu could not load. Start the backend and refresh.'));
  }, []);

  useEffect(() => {
    const onHash = () => {
      setPage(currentPage());
      setMoved(true);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => window.scrollTo(0, 0), [page]);

  const addLine = (line) =>
    setCart((c) => ({ ...c, [line.label]: { ...line, q: (c[line.label]?.q ?? 0) + 1 } }));

  const changeQuantity = (label, by) =>
    setCart((c) => {
      const next = { ...c };
      const q = next[label].q + by;
      if (q > 0) next[label] = { ...next[label], q };
      else delete next[label];
      return next;
    });

  function pickItem(item) {
    if (item.layers) setDrink(item);
    if (item.category === 'Bakes') addLine({ id: item._id, label: item.name, price: item.price, drink: false });
    else setChoosing(item);
  }

  function ordered(lines) {
    const total = stamps + lines.reduce((n, l) => n + (l.drink ? l.q : 0), 0);
    setStamps(total);
    try {
      localStorage.setItem('stamps', total);
    } catch {
      // storage can be blocked; the stamp card then lasts for this visit only
    }
    setCart({});
  }

  const lines = Object.values(cart);
  const screens = {
    home: (
      <>
        <Hero drink={drink} />
        <HomeSections />
      </>
    ),
    menu: <Menu items={menu} error={menuError} onAdd={pickItem} onHover={(x) => x.layers && setDrink(x)} />,
    about: <About />,
    brew: <Brew />,
    offers: <Offers stamps={stamps} />,
    book: <Book />,
    contact: <Contact />,
  };

  return (
    <>
      <Navbar page={page} count={lines.reduce((n, l) => n + l.q, 0)} onCart={() => setCartOpen(true)} />
      {page !== 'home' && (
        <div id="backbar">
          <button onClick={() => (moved ? window.history.back() : (window.location.hash = 'home'))}>← Back</button>
        </div>
      )}
      {screens[page]}
      <footer>Open daily, 8 am to 10 pm. 12 Garden Road, Northeast. Atif@example.com</footer>
      <Cart open={cartOpen} onClose={() => setCartOpen(false)} lines={lines} onChange={changeQuantity} onOrdered={ordered} />
      <OptionsDialog item={choosing} onAdd={addLine} onClose={() => setChoosing(null)} />
    </>
  );
}
