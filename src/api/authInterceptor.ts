import type { AxiosInstance } from "axios";

const SESSION_KEYS = ["token", "user", "userId", "userRole", "userBodega"];

export const clearSession = () => {
  SESSION_KEYS.forEach((key) => localStorage.removeItem(key));
};

export const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

let redirecting = false;

/**
 * Añade el token JWT a cada petición de la instancia y, si el backend
 * responde 401 (token vencido o inválido), cierra la sesión y vuelve al login.
 */
export const attachAuth = (api: AxiosInstance): AxiosInstance => {
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const sentToken = Boolean(error.config?.headers?.Authorization);
      if (
        error.response?.status === 401 &&
        sentToken &&
        !window.location.pathname.includes("/login") &&
        !redirecting
      ) {
        redirecting = true;
        clearSession();
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );

  return api;
};
