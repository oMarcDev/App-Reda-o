import { UserStats } from "@/lib/types";

interface ProgressOverviewProps {
  stats: UserStats;
}

export default function ProgressOverview({ stats }: ProgressOverviewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" data-testid="progress-overview">
      {/* Redações Escritas */}
      <div className="glass-effect rounded-xl p-6 neon-border hover:neon-glow transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mr-4">
              <i className="fas fa-pen-nib text-primary text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Redações Escritas</h3>
              <p className="text-muted-foreground text-sm">Este mês</p>
            </div>
          </div>
        </div>
        <div className="text-3xl font-bold text-primary mb-2" data-testid="essays-written">
          {stats.essaysWritten}
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <i className="fas fa-arrow-up text-green-400 mr-1"></i>
          <span>+3 desde semana passada</span>
        </div>
      </div>

      {/* Média de Pontuação */}
      <div className="glass-effect rounded-xl p-6 neon-border hover:neon-glow transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mr-4">
              <i className="fas fa-star text-accent text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Média de Pontuação</h3>
              <p className="text-muted-foreground text-sm">Simulada</p>
            </div>
          </div>
        </div>
        <div className="text-3xl font-bold text-accent mb-2" data-testid="average-score">
          {stats.averageScore}
        </div>
        <div className="w-full bg-secondary rounded-full h-2 mb-2">
          <div 
            className="bg-gradient-to-r from-accent to-primary h-2 rounded-full transition-all duration-1000" 
            style={{ width: `${(stats.averageScore / 1000) * 100}%` }}
          ></div>
        </div>
        <div className="text-sm text-muted-foreground">Meta: 1000 pontos</div>
      </div>

      {/* Streak de Estudos */}
      <div className="glass-effect rounded-xl p-6 neon-border hover:neon-glow transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center mr-4">
              <i className="fas fa-fire text-orange-500 text-xl animate-pulse"></i>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Streak de Estudos</h3>
              <p className="text-muted-foreground text-sm">Dias consecutivos</p>
            </div>
          </div>
        </div>
        <div className="text-3xl font-bold text-orange-500 mb-2" data-testid="study-streak">
          {stats.studyStreak}
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <i className="fas fa-calendar-check text-green-400 mr-1"></i>
          <span>Continue assim!</span>
        </div>
      </div>
    </div>
  );
}
