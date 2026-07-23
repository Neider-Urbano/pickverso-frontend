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

export interface UpdateProfileUser {
  bio?: string;
  username?: string;
  subscriptionPrice?: number;
}

export interface UpdatePasswordBody {
  currentPassword: string;
  newPassword: string;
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

  update: (body: UpdateProfileUser) => {
    return apiFetch<{
      success: boolean;
      data: {
        profile: UserProfile;
      };
    }>(`/api/users/me`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  },

  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    return apiFetch<{
      success: boolean;
      message: string;
      user: UserProfile;
    }>("/api/users/me/avatar", {
      method: "POST",
      body: formData,
    });
  },

  updatePassword: (body: UpdatePasswordBody) => {
    return apiFetch<{
      success: boolean;
      message: string;
    }>("/api/users/me/password", {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  },

  accountInactive: () => {
    return apiFetch<{
      success: boolean;
      message: string;
      data: { user: UserProfile };
    }>("/api/users/me/delete", {
      method: "POST",
    });
  },
};
