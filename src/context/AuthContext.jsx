import { createContext, useState } from "react";
import { updateUser } from "../services/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("User_Details")),
  );

  function saveUser(data) {
    setUser(data);
    localStorage.setItem("User_Details", JSON.stringify(data));
  }

  async function updateProfile(changes) {
    const updatedUser = await updateUser(user.id, changes);
    const updateUserData = {
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      monthlyBudget: updatedUser.monthlyBudget,
    };

    setUser(updateUserData);
    localStorage.setItem("User_Details", JSON.stringify(updateUserData));
  }

  function logout() {
    localStorage.removeItem("User_Details");
    setUser(null);
  }

  const values = { user, saveUser, logout, updateProfile };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
}
