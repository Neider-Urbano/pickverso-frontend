import { apiFetch } from "./api";

export interface Fixture {
  fixtureId: number;
  date: string;
  status: string;
  league: string;
  country: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
}

export const FixturesApi = {
  search: (q: string) =>
    apiFetch<{ success: boolean; data: { fixtures: Fixture[] } }>(
      `/api/fixtures/search?q=${encodeURIComponent(q)}`,
    ),

  today: () =>
    apiFetch<{
      success: boolean;
      data: { fixtures: Fixture[]; byLeague: Record<string, Fixture[]> };
    }>("/api/fixtures/today"),
};
