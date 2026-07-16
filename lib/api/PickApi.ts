import { TipsterStats } from "./UserApi";
import { apiFetch, Pagination } from "./api";

export enum StatusPick {
  WON = "WON",
  VOID = "VOID",
  LOST = "LOST",
  LOCKED = "LOCKED",
  PENDING = "PENDING",
}

export type StatusGroup = "active" | "finished";
export type SortBy = "latest" | "oldest" | "odds" | "stake";
export type SportFilter = "football" | "basketball" | "tennis";

export interface Pick {
  id: string;
  sport: SportFilter;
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
  lockedAt?: string | null;
  analysis?: string | null;
  tipster: {
    id: string;
    username: string;
    avatarUrl?: string;
    isVerified: boolean;
    stats?: {
      yield: number;
      roi: number;
      winRate: number;
      totalPicks: number;
    } | null;
  };
}

export interface PicksListParams {
  tipsterId?: string;
  statusGroup?: StatusGroup;
  sport?: SportFilter;
  minOdds?: number;
  maxOdds?: number;
  league?: string;
  sortBy?: SortBy;
  page?: number;
  limit?: number;
}

export interface PicksListMeta {
  statusGroup: StatusGroup | null;
  sport: SportFilter | null;
  sortBy: SortBy;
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
  list: (params?: PicksListParams) => {
    const qs = new URLSearchParams();

    if (params?.tipsterId) qs.set("tipsterId", params.tipsterId);
    if (params?.statusGroup) qs.set("statusGroup", params.statusGroup);
    if (params?.sport) qs.set("sport", params.sport);
    if (params?.minOdds !== undefined)
      qs.set("minOdds", String(params.minOdds));
    if (params?.maxOdds !== undefined)
      qs.set("maxOdds", String(params.maxOdds));
    if (params?.league) qs.set("league", params.league);
    if (params?.sortBy) qs.set("sortBy", params.sortBy);
    if (params?.page) qs.set("page", String(params.page));
    if (params?.limit) qs.set("limit", String(params.limit));

    return apiFetch<{
      success: boolean;
      data: {
        picks: Pick[];
        pagination: Pagination;
        meta: PicksListMeta;
      };
    }>(`/api/picks${qs.toString() ? `?${qs}` : ""}`);
  },

  create: (body: CreatePickBody) =>
    apiFetch<{ success: boolean; data: { pick: Pick } }>("/api/picks", {
      method: "POST",
      body: JSON.stringify(body),
    }),
};
