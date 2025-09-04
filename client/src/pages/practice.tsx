import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Topic } from "@shared/schema";
import { Link } from "wouter";

export default function Practice() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  
  const { data: topics, isLoading } = useQuery<Topic[]>({
    queryKey: ['/api/topics'],
  });

  const categories = ["Todos", "Tecnologia", "Sociedade", "Meio Ambiente", "Educação", "Política", "Cultura"];

  const filteredTopics = topics?.filter(topic => 
    selectedCategory === "Todos" || topic.category === selectedCategory
  ) || [];

  const challenges = [
    {
      title: "Introdução Express",
      description: "Escreva uma introdução completa em 10 minutos",
      icon: "fas fa-rocket",
      duration: "10 min",
      difficulty: "Fácil",
    },
    {
      title: "Argumentação Sólida",
      description: "Desenvolva dois argumentos consistentes",
      icon: "fas fa-dumbbell",
      duration: "20 min",
      difficulty: "Médio",
    },
    {
      title: "Conclusão Perfeita",
      description: "Crie uma conclusão com proposta detalhada",
      icon: "fas fa-target",
      duration: "15 min",
      difficulty: "Médio",
    },
    {
      title: "Redação Completa",
      description: "Escreva uma redação completa em 50 minutos",
      icon: "fas fa-clock",
      duration: "50 min",
      difficulty: "Difícil",
    },
  ];

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8 relative z-10" data-testid="practice-page">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
            Prática Inteligente 🎯
          </h1>
          <p className="text-muted-foreground text-lg">
            Treine com microdesafios e temas atualizados
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 relative z-10" data-testid="practice-page">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Prática Inteligente 🎯
        </h1>
        <p className="text-muted-foreground text-lg">
          Treine com microdesafios e temas atualizados
        </p>
      </div>

      {/* Quick Challenges */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-6 flex items-center">
          <i className="fas fa-dumbbell text-primary mr-3"></i>
          Microdesafios
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {challenges.map((challenge, index) => (
            <Link key={index} href={`/editor?challenge=${index}`}>
              <a 
                className="glass-effect rounded-xl p-6 neon-border hover:neon-glow hover:scale-105 transition-all duration-300 text-left group block"
                data-testid={`challenge-${index}`}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mr-4 group-hover:bg-primary/40 transition-all duration-300">
                    <i className={`${challenge.icon} text-primary text-xl`}></i>
                  </div>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{challenge.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{challenge.description}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {challenge.duration}
                  </Badge>
                  <Badge 
                    variant={challenge.difficulty === "Fácil" ? "default" : challenge.difficulty === "Médio" ? "secondary" : "destructive"}
                    className="text-xs"
                  >
                    {challenge.difficulty}
                  </Badge>
                </div>
              </a>
            </Link>
          ))}
        </div>
      </div>

      {/* Topics Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-6 flex items-center">
          <i className="fas fa-fire text-orange-500 mr-3 animate-pulse"></i>
          Temas para Praticar
        </h2>
        
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              data-testid={`category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic, index) => (
            <Card key={topic.id} className="glass-effect neon-border hover:neon-glow transition-all duration-300" data-testid={`topic-${index}`}>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {topic.category}
                  </Badge>
                  {topic.isHot && (
                    <Badge variant="destructive" className="text-xs">
                      <i className="fas fa-fire mr-1"></i>
                      Hot
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-lg">{topic.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {topic.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <Badge 
                    variant={topic.difficulty === "easy" ? "default" : topic.difficulty === "medium" ? "secondary" : "destructive"}
                    className="text-xs"
                  >
                    {topic.difficulty === "easy" ? "Fácil" : topic.difficulty === "medium" ? "Médio" : "Difícil"}
                  </Badge>
                  
                  <Link href={`/editor?topic=${topic.id}`}>
                    <Button size="sm" data-testid={`start-topic-${index}`}>
                      <i className="fas fa-play mr-2"></i>
                      Começar
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {filteredTopics.length === 0 && (
          <div className="text-center py-12">
            <i className="fas fa-search text-4xl text-muted-foreground mb-4"></i>
            <p className="text-muted-foreground">
              Nenhum tema encontrado para a categoria "{selectedCategory}"
            </p>
          </div>
        )}
      </div>

      {/* Practice Stats */}
      <Card className="glass-effect neon-border">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <i className="fas fa-chart-line text-accent mr-3"></i>
            Suas Estatísticas de Prática
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">15</div>
              <p className="text-sm text-muted-foreground">Desafios Concluídos</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">8</div>
              <p className="text-sm text-muted-foreground">Temas Praticados</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">3h 25m</div>
              <p className="text-sm text-muted-foreground">Tempo de Prática</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
