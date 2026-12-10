import { lazy, Suspense, useEffect, useState } from "react";
import useCart from "./hooks/useCart.js";
import { useRoute } from "./lib/router.js";
import { SafeStrip, AnnouncementBar, Header, MenuSheet } from "./components/Chrome.jsx";
import BottomNav from "./components/BottomNav.jsx";
import InstallBanner from "./components/InstallBanner.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Aura from "./pages/Aura.jsx";
import Contact from "./pages/Contact.jsx";
import Reviews from "./pages/Reviews.jsx";
import Wishlist from "./pages/Wishlist.jsx";

const Admin = lazy(() => import("./pages/admin/Admin.jsx"));

export default function App() {
  const cart = useCart();
  const { path, query } = useRoute();
  const [menu, setMenu] = useState(false);

  // Hide the bottom bar while the page is moving; bring it back a moment after scrolling stops.
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    let timer, last = root.scrollTop;
    const html = document.documentElement;
    const on = () => {
      const y = root.scrollTop;
      if (Math.abs(y - last) < 3) return;
      last = y;
      html.classList.add("nav-hidden");
      clearTimeout(timer);
      timer = setTimeout(() => html.classList.remove("nav-hidden"), 260);
    };
    root.addEventListener("scroll", on, { passive: true });
    return () => { root.removeEventListener("scroll", on); clearTimeout(timer); html.classList.remove("nav-hidden"); };
  }, []);

  // the admin page is a separate, plain screen: no shop bars
  if (path.startsWith("/admin")) {
    return <Suspense fallback={<div className="grid min-h-screen place-items-center text-sm text-mute">Loading…</div>}><Admin /></Suspense>;
  }

  let page;
  if (path.startsWith("/product/")) page = <Product key={path} id={path.split("/")[2]} onAdd={cart.add} />;
  else if (path === "/shop") page = <Shop query={query} onAdd={cart.add} />;
  else if (path === "/wishlist") page = <Wishlist onAdd={cart.add} />;
  else if (path === "/cart") page = <Cart cart={cart} />;
  else if (path === "/aura") page = <Aura onAdd={cart.add} />;
  else if (path === "/account" || path === "/contact") page = <Contact />;
  else if (path === "/reviews") page = <Reviews />;
  else page = <Home onAdd={cart.add} />;

  return (
    <>
      <SafeStrip />
      <AnnouncementBar />
      <Header count={cart.count} onMenu={() => setMenu(true)} />
      <main key={path} className="page min-h-[70vh]">{page}</main>
      <InstallBanner navHidden={false} />
      <BottomNav path={path} />
      <MenuSheet open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
