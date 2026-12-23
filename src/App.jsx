import { useEffect, useLayoutEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Strategy from "./pages/Strategy.jsx";
import Services from "./pages/Services.jsx";
import Products from "./pages/Products.jsx";
import Results from "./pages/Results.jsx";
import Careers from "./pages/Careers.jsx";
import Contact from "./pages/Contact.jsx";
import BookAppointment from "./pages/BookAppointment.jsx";
import NotFound from "./pages/NotFound.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import { SEO } from "./data/seo.js";
import initMain from "./effects/main.js";
import initHomeAI from "./effects/homeAI.js";
import initWebGL from "./effects/webgl.js";

// Top-level nav items in header order → used to mark the active menu item
const NAV_KEYS = [
  "strategy",
  "services",
  "products",
  "about",
  "careers",
  "results",
];

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { pathname, hash } = location;

  // Internal <a href="/..."> links navigate client-side (no full reload)
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest("a");
      if (
        !a ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const href = a.getAttribute("href");
      if (
        !href ||
        !href.startsWith("/") ||
        a.target === "_blank" ||
        href.endsWith(".php")
      )
        return;
      e.preventDefault();
      document.body.classList.remove("menu-open");
      navigate(href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  // Page title, meta description, body class, active nav item
  useLayoutEffect(() => {
    const meta = SEO[pathname] || {
      title: "Page not found | Keyblocks Strategy Consulting",
      description: "",
      slug: "404",
    };
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description);
    const b = document.body;
    [...b.classList]
      .filter((c) => c.startsWith("pg-"))
      .forEach((c) => b.classList.remove(c));
    b.classList.add("ai-home", `pg-${meta.slug}`);
    b.classList.remove("menu-open");
    const key = pathname.split("/")[1];
    document
      .querySelectorAll(".nav > li:not(.nav-ind)")
      .forEach((li, i) => li.classList.toggle("active", NAV_KEYS[i] === key));
  }, [pathname]);

  // Scroll to top on page change, or to the #section in the URL
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        document
          .getElementById(decodeURIComponent(hash.slice(1)))
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }, 120);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  // Start all animations / 3D scenes for the current page; clean them up when leaving it
  useEffect(() => {
    const stopMain = initMain();
    const stopAI = initHomeAI();
    const stopGL = initWebGL();
    return () => {
      stopGL();
      stopAI();
      stopMain();
    };
  }, [pathname]);

  return (
    <>
      <Header />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/strategy" element={<Strategy />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/results" element={<Results />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route
            path="/terms-and-conditions"
            element={
              <ComingSoon
                kicker="Terms & Conditions"
                title="Our Terms & Conditions are"
                accent="coming soon."
                text="We're finalising the terms that govern the use of this website and our services. The updated page will be published here shortly."
              />
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <ComingSoon
                kicker="Privacy Policy"
                title="Our Privacy Policy is"
                accent="coming soon."
                text="We're updating how we describe the way we collect, use and protect your information. The full policy will be published here shortly."
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
