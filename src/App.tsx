import Navbar from "./scenes/Navbar";
import Home from "./scenes/Home";
import Benefits from "./scenes/Benefits";
import OurClasses from "./scenes/OurClasses";
import ContactUs from "./scenes/ContactUs";
import Footer from "./scenes/Footer";
import { NavbarProvider } from "./contexts/NavbarContext";

export default function App() {
  return (
    <NavbarProvider>
      <div className="app bg-gray-20">
        <Navbar />
        <Home />
        <Benefits />
        <OurClasses />
        <ContactUs />
        <Footer />
      </div>
    </NavbarProvider>
  );
}
