import React from 'react'
import { useRegisterForm } from "../hooks/useRegisterForm.jsx";

const RegisterForm = () => {

    const { register, handleSubmit, onSubmit, errors } = useRegisterForm();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col shadow-xl gap-4 max-w-md mx-auto md:mt-10 rounded-xl bg-blue-100 p-4">
      <div>
        <label htmlFor="name">Nombre</label>
        <input
          type="text"
          id="name"
          {...register("name", { required: true })}
        />
        {errors.name && (
          <span className="text-red-500">Este campo es obligatorio</span>
        )}
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          {...register("email", { required: "El email es obligatorio", minLength: {value:5, message:"Debe tener almenos 6 carácteres"} })}
        />
        {errors.email && (
          <span className="text-red-500">{errors.email.message}</span>
        )}
      </div>
      <div>
        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          id="password"
          {...register("password", { required: true })}
        />
        {errors.password && (
          <span className="text-red-500">Este campo es obligatorio</span>
        )}
      </div>
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded-lg mt-4">
        {" "}
        Enviar{" "}
      </button>
    </form>
  );
}

export default RegisterForm