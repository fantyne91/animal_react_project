import React from "react";
import { useForm } from "react-hook-form";
import { UseUser } from "../context/UseUser";
import { useNavigate } from "react-router-dom";

export const useRegisterForm = () => {
    const navigate = useNavigate();
    const { register: registerUser } = UseUser();
  const {
    register,
    handleSubmit,    
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

    const onSubmit = (values) => {
        registerUser(values);
        alert("Usuario registrado correctamente");
        navigate("/dashboard", {state: {user: values}})
  };
  return {
    register,
    handleSubmit,
    onSubmit,
    errors
  };
};
