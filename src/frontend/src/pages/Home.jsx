import { useEffect } from "react";
import logo from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate(); 
  const TIEMPO_ESPERA_MS = 4500; // 4.5 segundos
  
  useEffect(() => {
    const redirectTimer = setTimeout(() => {
      navigate('/login'); 
    }, TIEMPO_ESPERA_MS);

    return () => {
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#18191a]">
      <img src={logo} alt="Logo" />
    </div>
  );
}

export default Home;
