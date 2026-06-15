import { apiFetch } from "./api";
import { User } from "./AuthApi";
import { PaginatedPicks } from "./PickApi";

export interface TipsterStats {
  yield: number;
  winRate: number;
  totalPicks: number;
  wonPicks: number;
  unitsWon: number;
  streak: number;
}

export interface TipsterRanking {
  rank: number;
  user: User;
  yield: number;
  winRate: number;
  totalPicks: number;
  wonPicks: number;
  unitsWon: number;
  streak: number;
}

export interface TipsterProfile extends User {
  stats: TipsterStats;
  followersCount: number;
  isFollowing: boolean;
}

export const tipsterApi = {
  ranking: (params?: { orderBy?: string; page?: number }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return apiFetch<{ success: boolean; data: { tipsters: TipsterRanking[] } }>(
      `/api/tipsters${qs ? `?${qs}` : ""}`,
    );
  },

  profile: (username: string) =>
    apiFetch<{
      success: boolean;
      data: { tipster: TipsterProfile; picks: PaginatedPicks };
    }>(`/api/tipsters/${username}`),
};
