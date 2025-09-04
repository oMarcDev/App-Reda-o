import { useQuery } from "@tanstack/react-query";
import { Topic } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";

export default function HotTopics() {
  const { data: topics, isLoading } = useQuery<Topic[]>({
    queryKey: ['/api/topics/hot'],
  });

  if (isLoading) {
    return (
      <div className="glass-effect rounded-xl p-6 neon-border" data-testid="hot-topics">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold flex items-center">
            <i className="fas fa-fire text-orange-500 mr-3 animate-pulse"></i>
            Temas em Alta
          </h3>
        </div>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
              <Skeleton className="h-4 w-20 mb-2" />
              <Skeleton className="h-4 w-3/4 mb-1" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const hotTopics = topics?.slice(0, 2) || [];

  return (
    <div className="glass-effect rounded-xl p-6 neon-border" data-testid="hot-topics">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center">
          <i className="fas fa-fire text-orange-500 mr-3 animate-pulse"></i>
          Temas em Alta
        </h3>
        <Link href="/practice">
          <a className="text-sm text-primary hover:text-accent transition-colors duration-300" data-testid="more-topics">
            Mais temas
          </a>
        </Link>
      </div>
      
      <div className="space-y-4">
        {hotTopics.map((topic, index) => (
          <div 
            key={topic.id}
            className={`p-4 rounded-lg ${index === 0 ? 'bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 hover:border-primary/40' : 'bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 hover:border-accent/40'} transition-all duration-300 group cursor-pointer`}
            data-testid={`hot-topic-${index}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <span className={`px-2 py-1 rounded-full ${index === 0 ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'} text-xs font-medium mr-2`}>
                    {topic.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    <i className="fas fa-fire text-orange-500 mr-1"></i>
                    Trending
                  </span>
                </div>
                <h4 className="font-medium text-foreground mb-1">{topic.title}</h4>
                <p className="text-sm text-muted-foreground">{topic.description}</p>
              </div>
              <Link href={`/editor?topic=${topic.id}`}>
                <button className={`ml-4 w-8 h-8 rounded-full ${index === 0 ? 'bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground' : 'bg-accent/20 text-accent hover:bg-accent hover:text-accent-foreground'} flex items-center justify-center transition-all duration-300`}>
                  <i className="fas fa-arrow-right text-sm"></i>
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center mr-3">
            <i className="fas fa-lightbulb text-orange-500"></i>
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground">Dica do Dia</h4>
            <p className="text-xs text-muted-foreground">Pratique escrevendo introduções de 5 linhas com tese clara</p>
          </div>
        </div>
      </div>
    </div>
  );
}
