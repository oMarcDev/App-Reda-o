import { useIsMobile } from "@/hooks/use-mobile";
import WelcomeHeader from "@/components/welcome-header";
import ProgressOverview from "@/components/progress-overview";
import SkillsProgress from "@/components/skills-progress";
import QuickActions from "@/components/quick-actions";
import RecentEssays from "@/components/recent-essays";
import HotTopics from "@/components/hot-topics";
import { UserStats, SkillProgress } from "@/lib/types";
import { Link } from "wouter";

export default function Dashboard() {
  const isMobile = useIsMobile();

  // Mock data - in real app this would come from API
  const userStats: UserStats = {
    essaysWritten: 12,
    averageScore: 850,
    studyStreak: 7,
    level: "Argumentador",
    xp: 250,
  };

  const skillsProgress: SkillProgress = {
    tese: 85,
    argumentacao: 85,
    coesao: 78,
    repertorio: 92,
    intervencao: 71,
  };

  return (
    <main className={`container mx-auto px-4 py-8 relative z-10 ${isMobile ? 'pb-20' : ''}`} data-testid="dashboard">
      <WelcomeHeader />
      <ProgressOverview stats={userStats} />
      <SkillsProgress skills={skillsProgress} stats={userStats} />
      <QuickActions />
      
      {/* Recent Essays & Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentEssays />
        <HotTopics />
      </div>

      {/* Floating Action Button */}
      <Link href="/editor">
        <button 
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-primary to-accent shadow-lg hover:shadow-xl neon-glow hover:scale-110 transition-all duration-300 flex items-center justify-center text-primary-foreground z-50"
          data-testid="floating-action-button"
        >
          <i className="fas fa-plus text-xl"></i>
        </button>
      </Link>
    </main>
  );
}
