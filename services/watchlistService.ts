import api from "@/lib/axios";

export const getWatchlist = async () => {
  const response = await api.get(
    "/watchlists"
  );

  return response.data;
};

export const addToWatchlist = async (
  animeId: number,
  status: string,
  watchedEpisodes: number
) => {
  const response = await api.post(
    "/watchlists/add",
    {
      animeId,
      status,
      watchedEpisodes,
    }
  );

  return response.data;
};

export const updateWatchlist = async (
  watchlistId: number,
  status: string,
  watchedEpisodes: number
) => {
  const response = await api.put(
    `/watchlists?watchlistId=${watchlistId}`,
    {
      status,
      watchedEpisodes,
    }
  );

  return response.data;
};

export const deleteWatchlist = async (
  watchlistId: number
) => {
  const response = await api.delete(
    `/watchlists?watchlistId=${watchlistId}`
  );

  return response.data;
};