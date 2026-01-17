export const getCachedData = (key) => {
  const data = JSON.parse(localStorage.getItem(key));
  if (!data) return null;
  if (Date.now() - data.timestamp > 60000) return null;
  return data.value;
};

export const setCache = (key, value) => {
  localStorage.setItem(
    key,
    JSON.stringify({
      value,
      timestamp: Date.now(),
    }),
  );
};
