import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("User_Details")),
  );

  function saveUser(data) {
    setUser(data);
    localStorage.setItem("User_Details", JSON.stringify(data));
  }
  function logout() {
    localStorage.removeItem("User_Details");
    setUser(null);
  }

  const values = { user, saveUser, logout };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
}
