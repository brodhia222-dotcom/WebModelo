export default function Footer() {
  return (
    <footer className="bg-[#0D1B2A] border-t border-[#2D4A7A]/40 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <p
              className="text-white text-lg font-normal mb-2"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Nombre y Apellido
            </p>
            <p className="text-[#4A5F7A] text-sm">Psicólogo/a · MP XXXXX</p>
            <p className="text-[#4A5F7A] text-sm mt-1">[Ciudad], Argentina</p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-[#8AA0BA] text-xs font-semibold tracking-widest uppercase mb-4">
              Navegación
            </p>
            <ul className="flex flex-col gap-2">
              {["Inicio", "Sobre mí", "Enfoque", "Servicios", "Contacto"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-").replace("é", "e").replace("í", "i")}`}
                    className="text-[#4A5F7A] hover:text-white text-sm transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="text-[#8AA0BA] text-xs font-semibold tracking-widest uppercase mb-4">
              Contacto
            </p>
            <ul className="flex flex-col gap-2 text-sm text-[#4A5F7A]">
              <li>Atención 100% virtual</li>
              <li>Lunes a viernes</li>
              <li className="mt-2">
                <a
                  href="#contacto"
                  className="text-[#4A90C4] hover:text-white transition-colors duration-200"
                >
                  Reservar sesión →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2D4A7A]/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#4A5F7A] text-xs">
            © {new Date().getFullYear()} Nombre y Apellido. Todos los derechos reservados.
          </p>
          <p className="text-[#4A5F7A] text-xs">
            Psicólogo/a · MP XXXXX · Atención virtual
          </p>
        </div>
      </div>
    </footer>
  );
}
