import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const signIn = async ({ email, password }: { email: string; password: string }) => {
  const { data } = await api.post("/auth/signin", { email, password });
  return data;
};

export const signUp = async ({ name, email, password }: { name: string; email: string; password: string }) => {
  const { data } = await api.post("/auth/signup", { name, email, password });
  return data;
};

export const getMe = async () => {
  const token = localStorage.getItem("@token");
  const { data } = await api.get("/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
};
