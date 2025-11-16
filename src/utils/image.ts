export const getImageUrl = (imageUrl: string) => {
  return `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}${imageUrl}`;
};
