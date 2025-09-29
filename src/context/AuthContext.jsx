import { createContext, useContext, useState, useEffect } from "react";
import { signIn, getMe, signUp } from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext({
  isAuthenticated: false,
  user: null,
  register: async () => {},
  login: async () => {},
  logout: () => {},
});

export default function AuthProvider({ children }) {
  const stored = typeof window !== "undefined" ? localStorage.getItem("@authUser") : null;
  const [user, setUser] = useState(stored ? JSON.parse(stored) : null);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) localStorage.setItem("@authUser", JSON.stringify(user));
    else localStorage.removeItem("@authUser");
  }, [user]);

  const login = async ({ email, password }) => {
    try {
      const { access_token } = await signIn({ email, password });
      localStorage.setItem("@token", access_token);
      const data = await getMe();
      setUser(data);
      navigate("/");
    } catch (error) {
      console.log(error);
      if (error.status === 401) {
        toast.error("Invalid Credentials!");
      }
    }
  };

  const register = async ({ name, email, password }) => {
    const newUser = { name, email, password };
    try {
      const { id } = await signUp(newUser);
      if (id) {
        toast.success("User registered successfully! Loading Profile");
        await login({ email, password });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("@token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
