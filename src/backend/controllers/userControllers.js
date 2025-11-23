import  {userService} from '../services/userServices.js';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

export const userControllers = {
    async getUsers(req, res){
        try{
            const users = await userService.getAllUsers();
            res.status(200).json({
                succes: true,
                data:users
            });
        }catch(error){
            res.status(500).json({
                succes: false,
                message: error.message
            });
        }
    },

    // Obtener perfil del usuario autenticado
    async getProfile(req, res) {
        try {
            const userId = req.user?.id;
            
            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Usuario no autenticado"
                });
            }
            
            const user = await userService.getUserById(userId);
            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "Usuario no encontrado"
                });
            }

            // No enviar la contraseña en la respuesta
            const { password, ...userWithoutPassword } = user;
            
            res.status(200).json({
                success: true,
                data: userWithoutPassword
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // Actualizar perfil del usuario autenticado
    async updateProfile(req, res) {
        try {
            console.log('req.body:', req.body);
            console.log('req.file:', req.file);
            
            const userId = req.user?.id;
            
            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Usuario no autenticado"
                });
            }
            
            console.log('userId:', userId);
            
            // Para FormData, req.body viene como objeto vacío si no hay archivos
            // Necesitamos manejar ambos casos: JSON y FormData
            let name;
            
            if (req.body && typeof req.body === 'object' && req.body.name) {
                // Caso FormData o JSON con nombre
                name = req.body.name;
            } else if (req.body && typeof req.body === 'string') {
                // Caso raro donde body viene como string
                try {
                    const parsed = JSON.parse(req.body);
                    name = parsed.name;
                } catch (e) {
                    name = req.body;
                }
            } else {
                return res.status(400).json({
                    success: false,
                    message: "El nombre es requerido"
                });
            }
            
            console.log('name procesado:', name);
            console.log('name type:', typeof name);
            
            // Validar que se proporcionó un nombre válido
            if (!name || (typeof name === 'string' && name.trim() === '')) {
                return res.status(400).json({
                    success: false,
                    message: "El nombre es requerido y no puede estar vacío"
                });
            }

            // Crear objeto de actualización
            const updateData = {
                name: String(name).trim()
            };
            
            console.log('updateData final:', updateData);

            // Actualizar directamente con Prisma
            const { PrismaClient } = await import('@prisma/client');
            const prisma = new PrismaClient();
            
            const updatedUser = await prisma.user.update({
                where: { id: userId },
                data: updateData
            });
            
            console.log('Update successful:', updatedUser);
            
            // No enviar la contraseña en la respuesta
            const { password, ...userWithoutPassword } = updatedUser;
            
            res.status(200).json({
                success: true,
                data: userWithoutPassword,
                message: "Perfil actualizado exitosamente"
            });
        } catch (error) {
            console.error('Error en updateProfile:', error);
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    async createUser (req, res){
        try{
            const {email, name}= req.body;
            //Validacion basica
            if(!email || !name){
                return res.status(400).json({
                    succes:false,
                    message:'Email y nombre son obligatorios'
                });
            }
            const newUser = await userService.createUser({email, name});
            res.status(201).json({
                succes:true,
                data: newUser,
                message: 'Usuario creado correctamente'
            });
        }catch(error){
            res.status(500).json({
                sucess:false,
                message:error.message
            });
        }
    },

    async updateUser(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const updatedUser = await userService.updateUser(id, updateData);
      
      res.status(200).json({
        success: true,
        data: updatedUser,
        message: 'Usuario actualizado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  async deleteUser(req, res) {
    try {
      const { id } = req.params;
      
      await userService.deleteUser(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}