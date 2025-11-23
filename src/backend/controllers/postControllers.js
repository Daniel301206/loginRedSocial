import postServices from "../services/postServices.js";

export const postControllers = {
  // Crear post
  async createPost(req, res) {
    try {
      const { title, content, authorId } = req.body;
      const image = req.file ? `/uploads/${req.file.filename}` : null; // Fix path format

      const newPost = await postServices.createPost({
        title,
        content,
        authorId: Number(authorId),
        image,
      });

      res.status(201).json({
        success: true,
        message: "Post creado exitosamente",
        data: newPost,
      });
    } catch (error) {
      console.error("Error al crear el post:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Error al crear el post",
      });
    }
  },

  // Obtener todos los posts
  async getAllPosts(req, res) {
    try {
      const posts = await postServices.getAllPosts();
      res.json({
        success: true,
        data: posts,
      });
    } catch (error) {
      console.error("Error obteniendo posts:", error);
      res.status(500).json({
        success: false,
        message: "Error al obtener las publicaciones",
      });
    }
  },

  // Obtener post por id
  async getPostById(req, res) {
    try {
      const post = await postServices.getPostById(Number(req.params.id));

      if (!post) {
        return res.status(404).json({
          success: false,
          message: "Post no encontrado",
        });
      }

      res.json({
        success: true,
        data: post,
      });
    } catch (error) {
      console.error("Error obteniendo post:", error);
      res.status(500).json({
        success: false,
        message: "Error al obtener la publicación",
      });
    }
  },

  // Actualizar post
  async updatePost(req, res) {
    try {
      const { title, content } = req.body;
      const image = req.file ? req.file.path : undefined;

      const updateData = {};
      if (title) updateData.title = title;
      if (content) updateData.content = content;
      if (image) updateData.image = image;

      const updatedPost = await postServices.updatePost(
        Number(req.params.id),
        updateData
      );

      res.json({
        success: true,
        message: "Post actualizado exitosamente",
        data: updatedPost,
      });
    } catch (error) {
      console.error("Error actualizando post:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Error al actualizar",
      });
    }
  },

  // Eliminar post
  async deletePost(req, res) {
    try {
      await postServices.deletePost(Number(req.params.id));
      res.json({
        success: true,
        message: "Post eliminado exitosamente",
      });
    } catch (error) {
      console.error("Error eliminando post:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Error al eliminar",
      });
    }
  },
};
