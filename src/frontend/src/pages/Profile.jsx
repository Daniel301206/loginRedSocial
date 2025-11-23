import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../Services/AuthService.js";
import Layout from "./Layout";

const Profile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  // Estado del usuario
  const [user, setUser] = useState({
    name: "",
    email: "",
    avatar: null
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });

  // Cargar datos del usuario al montar el componente
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      console.log("Iniciando carga de datos del usuario...");
      
      // Obtener datos del usuario desde el backend
      const token = authService.getToken();
      console.log("Token:", token ? "existe" : "no existe");
      
      const headers = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      console.log("Headers:", headers);

      const response = await fetch("http://localhost:3000/api/users/profile", {
        headers
      });
      
      console.log("Response status:", response.status);
      console.log("Response ok:", response.ok);
      
      if (response.ok) {
        const userData = await response.json();
        console.log("User data received:", userData);
        setUser(prev => ({
          ...prev,
          name: userData.data.name || "",
          email: userData.data.email || "",
          avatar: userData.data.avatar || null
        }));
      } else {
        const errorData = await response.json();
        console.error("Error response:", errorData);
        setMessage({ type: "error", text: errorData.message || "Error al cargar datos del perfil" });
      }
    } catch (error) {
      console.error("Error cargando datos del usuario:", error);
      setMessage({ type: "error", text: `Error de conexión: ${error.message}` });
    }
  };

  // Manejar cambio de imagen
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validar tipo de archivo
      if (!file.type.startsWith('image/')) {
        setMessage({ type: "error", text: "Solo se permiten archivos de imagen" });
        return;
      }
      
      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ type: "error", text: "La imagen no puede ser mayor a 5MB" });
        return;
      }

      setPreviewImage(URL.createObjectURL(file));
      setUser(prev => ({ ...prev, avatar: file }));
    }
  };

  // Manejar cambios en el formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  // Guardar cambios del perfil
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: "", text: "" });

    try {
      console.log("Iniciando guardado de perfil...");
      console.log("User data:", user);
      
      const token = authService.getToken();
      console.log("Token:", token ? "existe" : "no existe");
      
      // Si hay un archivo, usar FormData, si no, usar JSON
      if (user.avatar instanceof File) {
        console.log("Usando FormData (con archivo)");
        // Usar FormData para subir archivo
        const formData = new FormData();
        formData.append("name", user.name);
        formData.append("avatar", user.avatar);

        console.log("FormData:", formData);

        const response = await fetch("http://localhost:3000/api/users/profile", {
          method: "PUT",
          headers: {
            "Authorization": token ? `Bearer ${token}` : ""
          },
          body: formData
        });
        
        console.log("FormData response status:", response.status);
      } else {
        console.log("Usando JSON (solo texto)");
        // Usar JSON para solo actualizar nombre
        const response = await fetch("http://localhost:3000/api/users/profile", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": token ? `Bearer ${token}` : ""
          },
          body: JSON.stringify({ name: user.name })
        });
        
        console.log("JSON response status:", response.status);
        console.log("JSON response ok:", response.ok);
        
        const data = await response.json();
        console.log("Response data:", data);

        if (response.ok) {
          setMessage({ type: "success", text: "Perfil actualizado exitosamente" });
          setIsEditing(false);
          
          // Actualizar datos del usuario en el estado
          if (data.data) {
            setUser(prev => ({
              ...prev,
              name: data.data.name || prev.name,
              avatar: data.data.avatar || prev.avatar
            }));
            setPreviewImage(null);
          }
        } else {
          setMessage({ type: "error", text: data.message || "Error al actualizar perfil" });
        }
      }
    } catch (error) {
      console.error("Error actualizando perfil:", error);
      setMessage({ type: "error", text: `Error de conexión: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  // Cancelar edición
  const handleCancelEdit = () => {
    setIsEditing(false);
    setPreviewImage(null);
    loadUserData(); // Recargar datos originales
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header de la página */}
          <div className="mb-8">
            <div className="bg-black px-6 py-4 rounded-lg inline-block">
              <h1 className="text-3xl font-bold text-yellow-500 mb-2">Mi Perfil</h1>
              <p className="text-yellow-400">Gestiona tu información personal</p>
            </div>
          </div>

          {/* Mensajes */}
          {message.text && (
            <div className={`p-4 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
              {message.text}
            </div>
          )}

          {/* Header con gradiente */}
          <div className="bg-white text-black p-6 rounded-t-2xl border-b-2 border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="relative">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center text-2xl font-bold border-3 border-gray-600">
                  {user.avatar ? (
                    <img 
                      src={user.avatar} 
                      alt="Avatar" 
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span>{user.name.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                
                {/* Botón de editar foto */}
                {!isEditing && (
                  <button
                    onClick={() => document.getElementById('avatar-input').click()}
                    className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
                    title="Cambiar foto de perfil"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                )}
                
                {/* Input oculto para subir imagen */}
                <input
                  id="avatar-input"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>
              
              <div>
                <h1 className="text-2xl font-bold text-black">{user.name}</h1>
                <p className="text-gray-600">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Contenido del perfil */}
          <div className="p-6">
            {/* Formulario de edición */}
            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="space-y-6">
                {/* Nombre */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={user.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Email (solo lectura) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"
                    readOnly
                    disabled
                  />
                  <p className="text-xs text-gray-500 mt-1">El email no se puede cambiar</p>
                </div>

                {/* Botones */}
                <div className="flex gap-4 pt-6">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? "Guardando..." : "Guardar Cambios"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              /* Vista normal */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Nombre</h3>
                    <p className="text-lg text-gray-800">{user.name}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Email</h3>
                    <p className="text-lg text-gray-800">{user.email}</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition font-medium"
                >
                  Editar Perfil
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
