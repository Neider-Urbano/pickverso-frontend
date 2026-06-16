import { apiFetch } from "./api";
import { PaginatedPicks } from "./PickApi";
import { TipsterProfile } from "./TipsterApi";

export const FollowsApi = {
  follow: (tipsterId: string, token: string) =>
    apiFetch(`/api/follows/${tipsterId}`, { method: "POST", token }),

  unfollow: (tipsterId: string, token: string) =>
    apiFetch(`/api/follows/${tipsterId}`, { method: "DELETE", token }),

  feed: (token: string) =>
    apiFetch<{
      success: boolean;
      data: { tipsters: TipsterProfile[]; feed: PaginatedPicks };
    }>("/api/follows", { token }),
};
