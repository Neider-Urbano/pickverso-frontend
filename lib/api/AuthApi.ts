import { apiFetch } from "./api";

export enum Role {
  TIPSTER = "TIPSTER",
  BETTOR = "BETTOR",
}

export interface User {
  id: string;
  email: string;
  username: string;
  role: Role;
  avatarUrl?: string;
  bio?: string;
  isVerified: boolean;
  subscriptionPrice?: number;
  createdAt: string;
}

export const authApi = {
  register: (body: {
    email: string;
    username: string;
    password: string;
    role: Role;
  }) =>
    apiFetch<{ success: boolean; data: { user: User; token: string } }>(
      "/api/auth/register",
      {
        method: "POST",
        body: JSON.stringify(body),
      },
    ),

  login: (body: { email: string; password: string }) =>
    apiFetch<{ success: boolean; data: { user: User; token: string } }>(
      "/api/auth/login",
      {
        method: "POST",
        body: JSON.stringify(body),
      },
    ),

  me: (token: string) =>
    apiFetch<{ success: boolean; data: { user: User } }>("/api/auth/me", {
      token,
    }),
};
