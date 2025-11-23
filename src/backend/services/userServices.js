import {PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient;

export const userService ={
    //Crear usuarios
    async createUser(data){
        try{
            const {email, name} = data;
            return await prisma.user.create({
                data :{email, name}
            })
        }catch(error){
            throw new Error('Error al crear usuario' + error.message);
        }
    },

    //Obtener usuarios
    async getAllUsers(){
        try{
            return await prisma.user.findMany();
        }catch(error){
            throw new Error('Error al obtener usuarios' + error.message);
        }
    },

    // Obtener usuario por ID
    async getUserById(id) {
        try {
            return await prisma.user.findUnique({
                where: { id: parseInt(id) }
            });
        } catch (error) {
            throw new Error('Error al obtener usuario: ' + error.message);
        }
    },

    // Actualizar perfil del usuario (método específico)
    async updateProfile(id, data) {
        try {
            console.log('updateProfile called with:', { id, data, idType: typeof id });
            
            const { name, avatar } = data;
            
            // Crear objeto de actualización solo con los campos proporcionados
            const updateData = {};
            if (name) updateData.name = name;
            if (avatar) updateData.avatar = avatar;

            console.log('updateData final:', updateData);

            // Verificar que haya algo para actualizar
            if (Object.keys(updateData).length === 0) {
                throw new Error('No hay campos para actualizar');
            }

            const result = await prisma.user.update({
                where: { id: 1 }, // ID fijo para pruebas
                data: updateData
            });
            
            console.log('Update result:', result);
            return result;
        } catch (error) {
            console.error('Error in updateProfile:', error);
            throw new Error('Error al actualizar perfil: ' + error.message);
        }
    },

    async updateUser(id, data) {
      try {
        return await prisma.user.update({
          where: { id: 1 }, // ID fijo para pruebas
          data: data
          });
      } catch (error) {
          throw new Error('Error al actualizar usuario: ' + error.message);
          }
    },

    async deleteUser(id) {
      try {
        return await prisma.user.delete({
          where: { id: parseInt(id) }
        });
      } catch (error) {
          throw new Error('Error al eliminar usuario: ' + error.message);
      }
    }  
}
