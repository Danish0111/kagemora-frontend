import api from "@/lib/axios";

export const login = async (
  username: string,
  password: string
) => {
  const response = await api.post(
    "/auth/login",
    {
      username,
      password,
    }
  );

  return response.data;
};

export const register = async (
  username: string,
  email: string,
  password: string
) => {
  const response = await api.post(
    "/auth/register",
    {
      username,
      email,
      password,
    }
  );

  return response.data;
};

export const logout = async () => {
  const response = await api.post(
    "/auth/logout"
  );

  return response.data;
};