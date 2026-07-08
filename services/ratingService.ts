import api from "@/lib/axios";

export const rateAnime = async (data: {
  animeId: number,
  rating: number,
}) => {
  const response = await api.post("/ratings",data);

  return response.data;
};

export const deleteRating = async (
  animeId: number
) => {
  const response = await api.delete(
    `/ratings/${animeId}`
  );

  return response.data;
};