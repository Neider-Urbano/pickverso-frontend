// Components
import HeroSection from "./components/landing/HeroSection";
import RankingSection from "./components/landing/RankingSection";
import TodayFixtures from "./components/landing/TodayFixtures";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      <HeroSection />
      <RankingSection />
      <TodayFixtures />
    </main>
  );
}
