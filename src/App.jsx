import { useState } from 'react'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'
import './App.css'

const mahsulotlar = [
  {
    id: 1,
    nomi: "MacBook Pro",
    narxi: 12000000,
    rasm: "https://placehold.co/600x400/0f172a/38bdf8?text=MacBook",
    tavsif: "Apple M3 chip, 16GB RAM"
  },
  {
    id: 2,
    nomi: "iPhone 15",
    narxi: 8000000,
    rasm: "https://placehold.co/600x400/0f172a/a855f7?text=iPhone",
    tavsif: "A17 Pro chip, 48MP kamera"
  },
  {
    id: 3,
    nomi: "iPad Air",
    narxi: 6000000,
    rasm: "https://placehold.co/600x400/0f172a/22c55e?text=iPad",
    tavsif: "M2 chip, 10.9 dyuym"
  },
  {
    id: 4,
    nomi: "AirPods Pro",
    narxi: 2500000,
    rasm: "https://placehold.co/600x400/0f172a/f59e0b?text=AirPods",
    tavsif: "Active Noise Cancellation"
  },
  {
    id: 5,
    nomi: "Apple Watch",
    narxi: 3500000,
    rasm: "https://placehold.co/600x400/0f172a/ef4444?text=Watch",
    tavsif: "Series 9 GPS"
  },
  {
    id: 6,
    nomi: "iMac",
    narxi: 15000000,
    rasm: "https://placehold.co/600x400/0f172a/06b6d4?text=iMac",
    tavsif: "24-inch Retina"
  },
];

function App() {
  const [savat, setSavat] = useState([]);
  const [open, setOpen] = useState(false);

  const add = (m) => {
    const bor = savat.find(e => e.id === m.id);
    if (bor) {
      setSavat(savat.map(e =>
        e.id === m.id ? { ...e, soni: e.soni + 1 } : e
      ));
    } else {
      setSavat([...savat, { ...m, soni: 1 }]);
    }
  };

  const inc = (id) => {
    setSavat(savat.map(e =>
      e.id === id ? { ...e, soni: e.soni + 1 } : e
    ));
  };

  const dec = (id) => {
    setSavat(
      savat
        .map(e => e.id === id ? { ...e, soni: e.soni - 1 } : e)
        .filter(e => e.soni > 0)
    );
  };

  const remove = (id) => {
    setSavat(savat.filter(e => e.id !== id));
  };

  const count = savat.reduce((s, e) => s + e.soni, 0);

  return (
    <div className="app-bg">
      <Navbar count={count} toggle={() => setOpen(!open)} />

      <div className="main-container">
        <Cart
          savat={savat}
          inc={inc}
          dec={dec}
          remove={remove}
          open={open}
        />

        <h1 className="title">Premium Tech Collection</h1>

        <div className="grid">
          {mahsulotlar.map(p => (
            <ProductCard key={p.id} data={p} add={add} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;