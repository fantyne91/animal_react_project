import React from 'react'
import { UseUser } from '../context/UseUser';
import RegisterForm from '../components/RegisterForm';

const Dashboard = () => {
  const user = UseUser().user;

    return (
      <>
        {user ? (
          <div className="">            
              <h1>Tu cuenta</h1>            
            <div className="max-w-150 bg-blue-200 justify-self-center p-10 rounded-xl">
              <p className="text-lg font-semibold">Bienvenido {user.name}!</p>
              <p>Email: {user.email}</p>
            </div>
          </div>
        ) : (
          <div className="px-4">
            <h1>Inicia sesión para ver tus datos</h1>
            <RegisterForm />
          </div>
        )}
      </>
    );
}

export default Dashboard