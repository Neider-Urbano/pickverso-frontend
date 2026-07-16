import { apiFetch } from "./api";
import { PaginatedPicks } from "./PickApi";
import { ITipsterProfile } from "./TipsterApi";

export const FollowsApi = {
  follow: (tipsterId: string) =>
    apiFetch(`/api/follows/${tipsterId}`, { method: "POST" }),

  unfollow: (tipsterId: string) =>
    apiFetch(`/api/follows/${tipsterId}`, { method: "DELETE" }),

  feed: () =>
    apiFetch<{
      success: boolean;
      data: { tipsters: ITipsterProfile[]; feed: PaginatedPicks };
    }>("/api/follows"),
};
