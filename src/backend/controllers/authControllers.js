import { authServices } from "../services/authServices.js";
import { generateToken } from "../utils/auth.js";

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

export const authControllers = {
  // Registro tradicional
  async register(req, res) {
    try {
      const { email, name, password } = req.body;
      const result = await authServices.register({ email, name, password });

      res.status(201).json({
        success: true,
        message: "Usuario registrado exitosamente",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  // Login tradicional
  async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await authServices.login({ email, password });

      return res.status(200).json({
        success: true,
        message: "Inicio de sesión exitoso",
        data: result,
      });
    } catch (error) {
      if (error.message === "Email no encontrado") {
        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }

      if (error.message === "Contraseña incorrecta") {
        return res.status(401).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  // Google Callback
  async googleCallBack(req, res) {
    try {
      const user = req.user;
      const token = generateToken(user.id, user.email);
      res.redirect(`${FRONTEND_URL}/login-success?token=${token}`);
    } catch (error) {
      res.redirect(`${FRONTEND_URL}/login-error?message=${error.message}`);
    }
  },

  // Logout
  async logout(req, res) {
    try {
      // En una implementación más robusta, podríamos invalidar el token
      // Por ahora, simplemente respondemos con éxito
      res.status(200).json({
        success: true,
        message: "Sesión cerrada exitosamente",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error al cerrar sesión",
      });
    }
  },
};
