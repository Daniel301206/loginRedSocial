// AuthService.js - Servicio para manejar la autenticación

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const authService = {
  // Verificar si el usuario está autenticado
  isAuthenticated() {
    const token = localStorage.getItem("authToken");
    return !!token; // Devuelve true si hay token
  },

  // Obtener el token de autenticación
  getToken() {
    return localStorage.getItem("authToken");
  },

  // Cerrar sesión
  async logout() {
    try {
      // Opcional: Llamar al endpoint de logout del backend
      const token = this.getToken();
      if (token) {
        await fetch(`${API_URL}/api/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
      }
    } catch (error) {
      console.error('Error en logout del servidor:', error);
    } finally {
      // Siempre limpiar el token localmente
      localStorage.removeItem("authToken");
      localStorage.removeItem("user"); // Si guardas datos del usuario
    }
  },

  // Obtener datos del usuario (si los guardas en localStorage)
  getUser() {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  // Guardar datos del usuario
  setUser(user) {
    localStorage.setItem("user", JSON.stringify(user));
  }
};

export default authService;
