import { TipsterStats } from "./TipsterApi";
import { apiFetch, Pagination } from "./api";

export enum StatusPick {
  WON = "WON",
  VOID = "VOID",
  LOST = "LOST",
  LOCKED = "LOCKED",
  PENDING = "PENDING",
}

export interface Pick {
  id: string;
  matchDate: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  pickType: string;
  pickValue: string;
  odds: number;
  stake: number;
  isPremium: boolean;
  isPremiumLocked?: boolean;
  status: StatusPick;
  publishedAt: string;
  analysis?: string | null;
  tipster: {
    id: string;
    username: string;
    avatarUrl?: string;
    stats?: Partial<TipsterStats>;
  };
}

export interface CreatePickBody {
  matchId: string;
  matchDate: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  pickType: string;
  pickValue: string;
  odds: number;
  stake: number;
  isPremium: boolean;
  analysis?: string;
}

export interface PaginatedPicks {
  items: Pick[];
  pagination: Pagination;
}

export const PicksApi = {
  list: (
    params?: { tipsterId?: string; status?: string; page?: number },
    token?: string,
  ) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return apiFetch<{
      success: boolean;
      data: { picks: Pick[]; pagination: Pagination };
    }>(`/api/picks${qs ? `?${qs}` : ""}`, { token });
  },

  create: (body: CreatePickBody, token: string) =>
    apiFetch<{ success: boolean; data: { pick: Pick } }>("/api/picks", {
      method: "POST",
      body: JSON.stringify(body),
      token,
    }),
};
