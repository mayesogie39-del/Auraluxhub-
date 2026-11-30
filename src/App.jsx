import { useState } from "react";
import useCart from "./hooks/useCart.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Shop from "./components/Shop.jsx";
import Reviews from "./components/Reviews.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";

export default function App() {
  const cart = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Header count={cart.count} onCart={() => setOpen(true)} />
      <main>
        <Hero />
        <Shop onAdd={cart.add} />
        <Reviews />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CartDrawer open={open} onClose={() => setOpen(false)} cart={cart} />
    </>
  );
}
