import express from "express";
import { authControllers } from "../controllers/authControllers.js";
import passport from "passport";

const router = express.Router();
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

/**
 * @swagger
 * components:
 *  securitySchemes:
 *    BearerAuth:
 *      type: http
 *      scheme: bearer
 *      bearerFormat: JWT
 */

/**
 * @swagger
 * /api/auth/register:
 *  post:
 *    summary: Registrar nuevo usuario
 *    tags: [Auth]
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              email:
 *                type: string
 *                example: margarita@gmail.com
 *              name:
 *                type: string
 *                example: Margarita
 *              password:
 *                type: string
 *                example: patito123
 *    responses:
 *      201:
 *        description: Usuario registrado exitosamente
 *      400:
 *        description: Datos enviados incorrectos
 *      500:
 *        description: Error interno del servidor
 */
router.post("/register", authControllers.register);

/**
 * @swagger
 * /api/auth/login:
 *  post:
 *    summary: Iniciar sesion del usuario
 *    tags: [Auth]
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              email:
 *                type: string
 *                example: luzclarita@gmail.com
 *              password:
 *                type: string
 *                example: 123
 *    responses:
 *      200:
 *        description: Inicio de sesion exitoso
 *      401:
 *        description: Credenciales invalidas
 *      500:
 *        description: Error interno del servidor
 */
router.post("/login", authControllers.login);

/**
 * @swagger
 * /api/auth/logout:
 *  post:
 *    summary: Cerrar sesión del usuario
 *    tags: [Auth]
 *    security:
 *      - BearerAuth: []
 *    responses:
 *      200:
 *        description: Sesión cerrada exitosamente
 *      500:
 *        description: Error interno del servidor
 */
router.post("/logout", authControllers.logout);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${FRONTEND_URL}/login-error`,
  }),
  authControllers.googleCallBack
);

export default router;
