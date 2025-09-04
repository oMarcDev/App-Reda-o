import { useQuery } from "@tanstack/react-query";
import { Essay } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function RecentEssays() {
  // Mock user ID for demo - in real app this would come from auth context
  const userId = "demo-user";
  
  const { data: essays, isLoading } = useQuery<Essay[]>({
    queryKey: ['/api/essays/user', userId],
  });

  if (isLoading) {
    return (
      <div className="glass-effect rounded-xl p-6 neon-border" data-testid="recent-essays">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold flex items-center">
            <i className="fas fa-history text-primary mr-3"></i>
            Redações Recentes
          </h3>
        </div>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-start p-4 rounded-lg bg-secondary/30">
              <Skeleton className="w-10 h-10 rounded-lg mr-4" />
              <div className="flex-1">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2 mb-2" />
                <Skeleton className="h-3 w-1/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const recentEssays = essays?.slice(0, 2) || [];

  return (
    <div className="glass-effect rounded-xl p-6 neon-border" data-testid="recent-essays">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center">
          <i className="fas fa-history text-primary mr-3"></i>
          Redações Recentes
        </h3>
        <button className="text-sm text-primary hover:text-accent transition-colors duration-300" data-testid="view-all-essays">
          Ver todas
        </button>
      </div>
      
      <div className="space-y-4">
        {recentEssays.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <i className="fas fa-file-alt text-4xl mb-4 opacity-50"></i>
            <p>Nenhuma redação ainda</p>
            <p className="text-sm">Comece escrevendo sua primeira redação!</p>
          </div>
        ) : (
          recentEssays.map((essay, index) => (
            <div 
              key={essay.id} 
              className="flex items-start p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-all duration-300 group cursor-pointer"
              data-testid={`recent-essay-${index}`}
            >
              <div className={`w-10 h-10 rounded-lg ${index === 0 ? 'bg-primary/20' : 'bg-accent/20'} flex items-center justify-center mr-4 group-hover:${index === 0 ? 'bg-primary/40' : 'bg-accent/40'} transition-all duration-300`}>
                <i className={`fas fa-file-alt ${index === 0 ? 'text-primary' : 'text-accent'}`}></i>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground mb-1">{essay.title}</h4>
                <p className="text-sm text-muted-foreground mb-2">{essay.topic}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center">
                    <i className="fas fa-star text-accent mr-1"></i>
                    {essay.score || 'Não corrigida'} {essay.score && 'pontos'}
                  </span>
                  <span className="flex items-center">
                    <i className="fas fa-clock mr-1"></i>
                    {essay.createdAt ? new Date(essay.createdAt).toLocaleDateString('pt-BR') : 'Data não disponível'}
                  </span>
                </div>
              </div>
              <div className={`text-2xl ${index === 0 ? 'text-primary group-hover:text-accent' : 'text-accent group-hover:text-primary'} transition-colors duration-300`}>
                <i className="fas fa-chevron-right"></i>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
