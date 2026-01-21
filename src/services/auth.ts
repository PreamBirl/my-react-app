
// src/services/auth.ts
import { http } from "./http";
export const TOKEN_KEY = "token";
// Read token
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
// Is user authenticated
export function isAuthenticated(): boolean {
  return Boolean(getToken());
}
// Real login against ASP.NET Core API
// Backend endpoint: POST /api/auth/login { username, password }
// Response: { token: string, expiresAt: string }
export async function login(username: string, password: string): Promise<void> {
  if (!username || !password) {
    throw new Error("Username and Password required.");
  }
  const res = await http.post<{ token: string; expiresAt: string }>("/api/auth/login", {
    username,
    password,
  });
  // Save the real JWT
  localStorage.setItem(TOKEN_KEY, res.data.token);
}
// Clear token and redirect to login
export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
  window.location.href = "/login";
}
