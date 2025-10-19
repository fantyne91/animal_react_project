import { createContext, useContext } from "react";

export const UserContext = createContext();

export const UseUser = () => {
  const context = useContext(UserContext);
  return context;
};
