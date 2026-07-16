type SubStatus = "ACTIVE" | "CANCELLED" | "EXPIRED";

export interface Subscription {
  id: string;
  tipster: {
    id: string;
    username: string;
    avatarUrl?: string;
    isVerified: boolean;
  };
  planPrice: number;
  currency: string;
  status: SubStatus;
  renewsAt: string;
}
