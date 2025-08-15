import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-indigo-600 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold">Mi App</h1>

        {/* Menú escritorio */}
        <div className="hidden md:flex gap-x-6">
          <a href="#" className="hover:underline hover:text-gray-200">Inicio</a>
          <a href="#" className="hover:underline hover:text-gray-200">Servicios</a>
          <a href="#" className="hover:underline hover:text-gray-200">Contacto</a>
        </div>

        {/* Botón móvil */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? (
            // Icono X
            <svg xmlns="http://www.w3.org/2000/svg"
                 fill="none" viewBox="0 0 24 24" strokeWidth={2}
                 stroke="currentColor" className="h-6 w-6 text-white">
              <path strokeLinecap="round" strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Icono hamburguesa
            <svg xmlns="http://www.w3.org/2000/svg"
                 fill="none" viewBox="0 0 24 24" strokeWidth={2}
                 stroke="currentColor" className="h-6 w-6 text-white">
              <path strokeLinecap="round" strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Menú móvil */}
      {isOpen && (
        <div className="flex flex-col gap-4 mt-4 md:hidden">
          <a href="#" className="hover:underline hover:text-gray-200">Inicio</a>
          <a href="#" className="hover:underline hover:text-gray-200">Servicios</a>
          <a href="#" className="hover:underline hover:text-gray-200">Contacto</a>
        </div>
      )}
    </nav>
  );
}