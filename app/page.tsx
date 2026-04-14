import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SobreMi from "@/components/SobreMi";
import Enfoque from "@/components/Enfoque";
import Servicios from "@/components/Servicios";
import ComoEmpezamos from "@/components/ComoEmpezamos";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SobreMi />
        <Enfoque />
        <Servicios />
        <ComoEmpezamos />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
