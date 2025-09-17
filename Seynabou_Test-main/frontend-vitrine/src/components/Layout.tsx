import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbare/Navbar";
import Testimonials from "./sections/Testimonials";
import ContactSection from "./sections/ContactSection";
import Footer from "./Footer/Footer";


export default function Layout() {
  const location = useLocation();

  return (
    <>
      <Navbar />

      <Outlet /> {/* Ici s'affichent Home ou MerchantForm */}

      {/* On affiche Testimonials et ContactSection uniquement sur la page d’accueil */}
      {location.pathname === "/" && (
        <>
          <Testimonials />
          <ContactSection />
        </>
      )}

      <Footer />
    </>
  );
}
