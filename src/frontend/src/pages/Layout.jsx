import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import lupa from "../assets/lupa.png";
import logoEmpresa from "../assets/logoEmpresa.png"
import chat from "../assets/chat.png";
import Home from "../assets/Home.png";
import Video from "../assets/Video.png";
import Solicitudes from "../assets/Solicitudes.png";
import Notificaciones from "../assets/Notificaciones.png";
import Grupos from "../assets/Grupos.png";
import authService from "../Services/AuthService.js";

const Layout = ({ children }) => {
  const navigate = useNavigate(); // 👈 para cambiar de ventana
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  // Verificar si el usuario está autenticado
  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate("/login"); // Redirigir al login si no está autenticado
    }
  }, [navigate]);

  // Función para cerrar sesión
  const handleLogout = async () => {
    await authService.logout();
    navigate("/login"); // Redirigir al login
  };

  // Cerrar menú cuando se hace clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-0 text-gray-200">
      <header className="w-full sticky top-0 bg-gray-900 text-gray-200 shadow-lg z-20">
        {/* FILA SUPERIOR: Logo, Título y Acciones */}
        <div className="flex justify-between items-center px-6 py-4">
          {/* Logo y nombre */}
          <div className="flex items-center gap-3">
            <img
              src={logoEmpresa}
              alt="Logo"
              className="w-10 h-10 object-contain"
            />
            <h1 className="text-2xl font-bold text-yellow-500">Chatter</h1>
          </div>

          {/* Lupa + Menú Usuario juntos a la derecha */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSearch(true)}
              className="text-black bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition"
            >
              <img src={lupa} alt="Buscar" className="w-6 h-6" />
            </button>

            {/* Botón de chat */}
            <button
              onClick={() => navigate("/chats")}
              className="flex flex-col items-end hover:text-yellow-500 transition"
            >
              <img
                src={chat}
                alt="Chat"
                className="w-10 h-10 rounded-full object-cover"
              />
            </button>

            {/* Menú de Usuario */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center justify-center w-10 h-10 bg-gray-700 rounded-full hover:bg-gray-600 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-200">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.16-.415-7.499-1.132z" />
                </svg>
              </button>

              {/* Menú desplegable */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="py-1">
                    <button
                      onClick={() => {
                        navigate("/profile");
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.16-.415-7.499-1.132z" />
                      </svg>
                      Perfil
                    </button>
                    <button
                      onClick={() => {
                        // Opcional: ir a configuración
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0m-3.75 0H7.5M9.75 12h9.75m-9.75 0a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0m-3.75 0H7.5m-9-6h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H4.5m9.75 0h9.75m-9.75 0a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0m-3.75 0h-9.75" />
                      </svg>
                      Configuración
                    </button>
                    <hr className="my-1 border-gray-200" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Cerrar sesión
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* FILA INFERIOR: Barra de navegación con íconos */}
        <nav className="flex justify-center items-center gap-8 bg-gray-800 border-t border-gray-700 py-2">
          <button
            onClick={() => navigate("/ventanaInicio")}
            className="flex flex-col items-center hover:text-yellow-500 transition"
          >
            <img src={Home} alt="Inicio" className="w-6 h-6 mb-1" />
            <span className="text-xs">Inicio</span>
          </button>

          <button
            onClick={() => navigate("/video")}
            className="flex flex-col items-center hover:text-yellow-500 transition"
          >
            <img src={Video} alt="Video" className="w-6 h-6 mb-1" />
            <span className="text-xs">Video</span>
          </button>

          <button
            onClick={() => navigate("/solicitudes")}
            className="flex flex-col items-center hover:text-yellow-500 transition"
          >
            <img src={Solicitudes} alt="Solicitudes" className="w-6 h-6 mb-1" />
            <span className="text-xs">Solicitudes</span>
          </button>

          <button
            onClick={() => navigate("/notificaciones")}
            className="flex flex-col items-center hover:text-yellow-500 transition"
          >
            <img
              src={Notificaciones}
              alt="Notificaciones"
              className="w-6 h-6 mb-1"
            />
            <span className="text-xs">Notificaciones</span>
          </button>

          <button
            onClick={() => navigate("/grupos")}
            className="flex flex-col items-center hover:text-yellow-500 transition"
          >
            <img src={Grupos} alt="Grupos" className="w-6 h-6 mb-1" />
            <span className="text-xs">Grupos</span>
          </button>
        </nav>
      </header>
      <main className="flex-1 p-4 flex justify-center items-center">
        {children}
      </main>
    </div>
  );
};

export default Layout;
