import useCart from "./hooks/useCart.js";
import { useRoute } from "./lib/router.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import BottomNav from "./components/BottomNav.jsx";
import SkinBot from "./components/SkinBot.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Reviews from "./pages/Reviews.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  const cart = useCart();
  const { path, query } = useRoute();

  let page;
  if (path.startsWith("/product/")) page = <Product key={path} id={path.split("/")[2]} onAdd={cart.add} />;
  else if (path === "/shop") page = <Shop onAdd={cart.add} query={query} />;
  else if (path === "/cart") page = <Cart cart={cart} />;
  else if (path === "/reviews") page = <Reviews />;
  else if (path === "/contact") page = <Contact />;
  else page = <Home onAdd={cart.add} />;

  return (
    <>
      <Header count={cart.count} />
      <main key={path} className="min-h-[70vh] animate-page-in">{page}</main>
      <Footer />
      <SkinBot onAdd={cart.add} />
      <BottomNav path={path} count={cart.count} />
    </>
  );
}
