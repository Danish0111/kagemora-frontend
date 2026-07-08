import api from "@/lib/axios";

export const searchAnime = async (
  query: string
) => {
  const response = await api.get(
    `/animes/search?q=${query}`
  );

  return response.data;
};

export const getAnimeById = async (
  animeId: number
) => {
  const response = await api.get(
    `/animes/${animeId}`
  );

  return response.data;
};

export const getAnimeReviews = async (
  animeId: number
) => {
  const response = await api.get(
    `/animes/${animeId}/reviews`
  );

  return response.data;
};

export const getAnimeRatings = async (
  animeId: number
) => {
  const response = await api.get(
    `/animes/${animeId}/ratings`
  );

  return response.data;
};