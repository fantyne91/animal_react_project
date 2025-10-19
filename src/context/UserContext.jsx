import { useState } from "react";

import  {UserContext} from "./UseUser.js";

export const UserProvider = ({ children }) => {
    const [ user, setUser ] = useState(null);

    const register = (userData) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData))
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    }
    return (
        <UserContext.Provider value={{user, register, logout}}>
            {children}
        </UserContext.Provider>
    );
}
