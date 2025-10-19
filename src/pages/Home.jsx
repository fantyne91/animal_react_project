
import { UseUser } from '../context/UseUser';
import Button from '../components/Button.jsx';
import { useNavigate } from 'react-router-dom';
  
const Home = () => {
  const userData = UseUser();
  const navigate = useNavigate();
  const handleOnClick = () => {
    navigate("/animals");
  }
  return (
    <div className="flex flex-col items-center relative overflow-x-hidden h-screen">
      {!userData.user ? (
        <>
          <div>
            <h1>Bienvenido a la página de adopción de animales.</h1>
          </div>
        </>
      ) : (
        <div>
          <h1 className="flex-col text-center">
            Bienvenido a la página de adopción de animales
            <span className="text-blue-500">
              {userData.user.name.toUpperCase()}
            </span>
          </h1>
        </div>
      )}
      <h2> Encuentra tu match animal </h2>

      <Button text="Adopta ya" onClick={handleOnClick} />
      <img
        src="/dog.jpg"
        className="absolute md:top-10 md:right-10 -z-1 top-50 -right-30 "
      />
    </div>
  );
}

export default Home