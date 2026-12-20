const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
export const getAccessToken = () => localStorage.getItem("bloom_access");
export const setTokens = data => {
  localStorage.setItem("bloom_access", data.access);
  if (data.refresh) localStorage.setItem("bloom_refresh", data.refresh);
};
export const clearTokens = () => {
  localStorage.removeItem("bloom_access");
  localStorage.removeItem("bloom_refresh");
};

export async function apiRequest(path, options = {}) {
  const token = getAccessToken();
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };
  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || Object.values(data).flat().join(" ") || "Ошибка запроса");
  }
  return data;
}
