import { lazy, Suspense } from "react";
import useCart from "./hooks/useCart.js";
import useScroll from "./hooks/useScroll.js";
import { useRoute } from "./lib/router.js";
import { useTheme } from "./lib/theme.js";
import TopBar from "./components/TopBar.jsx";
import InstallBanner from "./components/InstallBanner.jsx";
import BottomNav from "./components/BottomNav.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Aura from "./pages/Aura.jsx";
import Contact from "./pages/Contact.jsx";
import Reviews from "./pages/Reviews.jsx";

const Admin = lazy(() => import("./pages/admin/Admin.jsx"));

export default function App() {
  const cart = useCart();
  const scroll = useScroll();
  const { path, query } = useRoute();
  const [theme, setTheme] = useTheme();

  // the admin page is a separate, plain screen: no shop bars
  if (path.startsWith("/admin")) {
    return <Suspense fallback={<div className="grid min-h-screen place-items-center text-sm text-mute">Loading…</div>}><Admin /></Suspense>;
  }

  const floating = path === "/" || path === "/contact" || path.startsWith("/product/");
  const navHidden = scroll.hidden && path !== "/aura";

  let page;
  if (path.startsWith("/product/")) page = <Product key={path} id={path.split("/")[2]} onAdd={cart.add} navHidden={navHidden} />;
  else if (path === "/shop") page = <Shop query={query} />;
  else if (path === "/cart") page = <Cart cart={cart} />;
  else if (path === "/aura") page = <Aura onAdd={cart.add} />;
  else if (path === "/contact") page = <Contact theme={theme} setTheme={setTheme} />;
  else if (path === "/reviews") page = <Reviews />;
  else page = <Home onAdd={cart.add} />;

  return (
    <>
      <TopBar path={path} scroll={scroll} count={cart.count} theme={theme} setTheme={setTheme} />
      <main key={path} className="page min-h-screen" style={{ paddingTop: floating ? 0 : "calc(var(--bar-h) + var(--tb-top))" }}>{page}</main>
      <InstallBanner navHidden={navHidden} />
      <BottomNav path={path} count={cart.count} hidden={navHidden} />
    </>
  );
}
