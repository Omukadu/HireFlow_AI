import { createContext, useContext } from "react";
import { useAuth } from "./AuthContext.jsx";

const UserCtx = createContext(null);
export const useUser = () => useContext(UserCtx);

export function UserProvider({ children }) {
  const { user, setUser } = useAuth();
  return <UserCtx.Provider value={{ profile: user, updateProfile: setUser }}>{children}</UserCtx.Provider>;
}
