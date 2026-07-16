import { User } from "./AuthApi";
import { Pick } from "./PickApi";
import { TipsterStats } from "./UserApi";
import { apiFetch, Pagination } from "./api";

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

export type SportFilter = "soccer" | "basketball" | "tennis";
export type WinRateFilter = 50 | 65 | 75;

export interface TipsterListParams {
  sport?: SportFilter;
  minYield?: number;
  minWinRate?: WinRateFilter;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export type TipsterBadge =
  | "RISING_STAR"
  | "RELIABILITY"
  | "TOP_5_GLOBAL"
  | "TOP_1_GLOBAL"
  | null;

export interface TipsterListItem {
  id: string;
  username: string;
  avatarUrl?: string;
  isVerified: boolean;
  subscriptionPrice?: number;
  bio?: string;
  createdAt: string;
  badge: TipsterBadge;
  picksToday: number;
  stats: {
    totalPicks: number;
    wonPicks: number;
    yield: number;
    winRate: number;
    unitsWon: number;
    streak: number;
  };
}

export interface TipsterListPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
}

export interface ITipsterProfile extends User {
  stats: TipsterStats;
  followersCount: number;
  isFollowing: boolean;
}

export const TipsterApi = {
  ranking: (params?: { orderBy?: string; page?: number }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return apiFetch<{ success: boolean; data: { tipsters: TipsterRanking[] } }>(
      `/api/tipsters/ranking${qs ? `?${qs}` : ""}`,
    );
  },

  picks: (
    id: string,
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
        picks: Pick[];
        pagination: Pagination;
      };
    }>(`/api/tipsters/${id}/picks${qs.toString() ? `?${qs}` : ""}`);
  },

  list: (params?: TipsterListParams) => {
    const qs = new URLSearchParams();

    if (params?.sport) qs.set("sport", params.sport);
    if (params?.minYield !== undefined)
      qs.set("minYield", String(params.minYield));
    if (params?.minWinRate !== undefined)
      qs.set("minWinRate", String(params.minWinRate));
    if (params?.maxPrice !== undefined)
      qs.set("maxPrice", String(params.maxPrice));
    if (params?.page) qs.set("page", String(params.page));
    if (params?.limit) qs.set("limit", String(params.limit));

    return apiFetch<{
      success: boolean;
      data: {
        tipsters: TipsterListItem[];
        pagination: TipsterListPagination;
        meta: {
          sport: SportFilter;
          minYield: number;
          minWinRate: number | null;
          maxPrice: number | null;
        };
      };
    }>(`/api/tipsters${qs.toString() ? `?${qs}` : ""}`);
  },
};
