import api from "@/lib/axios";

export const getCurrentUser =
  async () => {
    const response = await api.get(
      "/user/me"
    );

    return response.data;
  };

export const updateUsername =
  async (username: string) => {
    const response = await api.put(
      "/user/update-username",
      {
        username,
      }
    );

    return response.data;
  };

export const updateBio = async (
  bio: string
) => {
  const response = await api.put(
    "/user/update-bio",
    {
      bio,
    }
  );

  return response.data;
};