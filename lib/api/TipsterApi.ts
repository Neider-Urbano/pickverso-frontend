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

export interface MonthlyPerformance {
  month: string;
  profit: number;
  roi: number;
}

export interface TipsterProfile extends User {
  stats: TipsterStats;
  followersCount: number;
  isFollowing: boolean;
}

export const TipsterApi = {
  ranking: (params?: { orderBy?: string; page?: number }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return apiFetch<{ success: boolean; data: { tipsters: TipsterRanking[] } }>(
      `/api/tipsters${qs ? `?${qs}` : ""}`,
    );
  },

  profile: (
    username: string,
    params?: {
      picksPage?: number;
      picksLimit?: number;
    },
  ) => {
    const qs = new URLSearchParams();

    if (params?.picksPage) {
      qs.set("picksPage", String(params.picksPage));
    }

    if (params?.picksLimit) {
      qs.set("picksLimit", String(params.picksLimit));
    }

    return apiFetch<{
      success: boolean;
      data: {
        tipster: TipsterProfile;
        picks: PaginatedPicks;
        monthlyPerformance: MonthlyPerformance[];
      };
    }>(`/api/tipsters/${username}${qs.toString() ? `?${qs}` : ""}`);
  },
};
