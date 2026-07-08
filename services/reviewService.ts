import api from "@/lib/axios";

export const addReview = async (
  animeId: number,
  content: string
) => {
  const response = await api.post(
    "/reviews",
    {
      animeId,
      content,
    }
  );

  return response.data;
};

export const updateReview = async (
  reviewId: number,
  content: string
) => {
  const response = await api.put(
    `/reviews/${reviewId}`,
    {
      content,
    }
  );

  return response.data;
};

export const deleteReview = async (
  reviewId: number
) => {
  const response = await api.delete(
    `/reviews/${reviewId}`
  );

  return response.data;
};