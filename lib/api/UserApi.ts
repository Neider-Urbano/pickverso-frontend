// Api
import { apiFetch } from "./api";
import { User } from "./AuthApi";

export interface TipsterStats {
  yield: number;
  winRate: number;
  totalPicks: number;
  wonPicks: number;
  unitsWon: number;
  streak: number;
}

export interface BettorStats {
  roi: number;
  followedPicks: number;
  totalProfitLoss: number;
  followedWinRate: number;
  activeSubscriptions: number;
  newSubscriptionsThisMonth: number;
}

export interface UserProfile extends User {
  stats: TipsterStats;
  followersCount: number;

  //Bettors
  bettorStats: BettorStats;
  followingCount: number;
  activeSubsCount: number;
}

export const UserApi = {
  profile: (id: string) => {
    return apiFetch<{
      success: boolean;
      data: {
        profile: UserProfile;
      };
    }>(`/api/users/${id}`);
  },
};
