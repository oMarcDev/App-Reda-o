import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { EssayFeedback } from "@/lib/types";

export default function Editor() {
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [feedback, setFeedback] = useState<EssayFeedback | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [focusMode, setFocusMode] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  const saveEssayMutation = useMutation({
    mutationFn: async (essayData: any) => {
      const response = await apiRequest('POST', '/api/essays', essayData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Redação salva com sucesso!",
        description: "Seu rascunho foi salvo automaticamente.",
      });
      return data;
    },
    onError: () => {
      toast({
        title: "Erro ao salvar",
        description: "Não foi possível salvar sua redação.",
        variant: "destructive",
      });
    }
  });

  const correctEssayMutation = useMutation({
    mutationFn: async (essayId: string) => {
      const response = await apiRequest('POST', `/api/essays/${essayId}/correct`, {});
      return response.json();
    },
    onSuccess: (data) => {
      setScore(data.score);
      setFeedback(data.feedback);
      toast({
        title: "Correção concluída!",
        description: `Sua redação recebeu ${data.score} pontos.`,
      });
    },
    onError: () => {
      toast({
        title: "Erro na correção",
        description: "Não foi possível corrigir sua redação.",
        variant: "destructive",
      });
    }
  });

  const handleContentChange = (value: string) => {
    setContent(value);
    setWordCount(value.split(/\s+/).filter(word => word.length > 0).length);
  };

  const handleSave = async () => {
    if (!title || !topic || !content) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha título, tema e conteúdo antes de salvar.",
        variant: "destructive",
      });
      return;
    }

    const essayData = {
      userId: "demo-user", // In real app, get from auth context
      title,
      topic,
      category: "Geral",
      content,
      isDraft: true,
    };

    saveEssayMutation.mutate(essayData);
  };

  const handleCorrect = async () => {
    if (!content) {
      toast({
        title: "Redação vazia",
        description: "Escreva sua redação antes de solicitar correção.",
        variant: "destructive",
      });
      return;
    }

    // First save the essay, then correct it
    const essayData = {
      userId: "demo-user",
      title: title || "Redação sem título",
      topic: topic || "Tema não especificado",
      category: "Geral",
      content,
      isDraft: false,
    };

    try {
      const savedEssay = await saveEssayMutation.mutateAsync(essayData);
      correctEssayMutation.mutate(savedEssay.id);
    } catch (error) {
      // Error handled by mutation
    }
  };

  const getWordCountColor = () => {
    if (wordCount < 200) return "text-red-400";
    if (wordCount > 400) return "text-red-400";
    if (wordCount >= 250 && wordCount <= 350) return "text-green-400";
    return "text-yellow-400";
  };

  if (focusMode) {
    return (
      <div className="min-h-screen bg-background text-foreground p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-primary">Modo Foco</h1>
            <Button 
              variant="outline" 
              onClick={() => setFocusMode(false)}
              data-testid="exit-focus-mode"
            >
              <i className="fas fa-expand mr-2"></i>
              Sair do Foco
            </Button>
          </div>
          
          <div className="glass-effect rounded-xl p-6 neon-border">
            <Textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              placeholder="Comece sua redação aqui..."
              className="min-h-[500px] bg-transparent border-none resize-none text-lg leading-relaxed focus:ring-0"
              data-testid="focus-mode-textarea"
            />
          </div>
          
          <div className="flex justify-between items-center mt-4">
            <span className={`text-sm font-medium ${getWordCountColor()}`}>
              {wordCount} palavras
            </span>
            <div className="flex space-x-2">
              <Button onClick={handleSave} disabled={saveEssayMutation.isPending}>
                <i className="fas fa-save mr-2"></i>
                {saveEssayMutation.isPending ? "Salvando..." : "Salvar"}
              </Button>
              <Button onClick={handleCorrect} disabled={correctEssayMutation.isPending}>
                <i className="fas fa-robot mr-2"></i>
                {correctEssayMutation.isPending ? "Corrigindo..." : "Corrigir"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 relative z-10" data-testid="editor-page">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Editor de Redação ✍️
        </h1>
        <p className="text-muted-foreground text-lg">
          Crie sua redação com feedback em tempo real
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Section */}
        <div className="lg:col-span-2">
          <Card className="glass-effect neon-border">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Sua Redação</CardTitle>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setFocusMode(true)}
                    data-testid="focus-mode-button"
                  >
                    <i className="fas fa-compress mr-2"></i>
                    Modo Foco
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Título da redação"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                data-testid="essay-title"
              />
              
              <Input
                placeholder="Tema da redação"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                data-testid="essay-topic"
              />
              
              <div className="relative">
                <Textarea
                  value={content}
                  onChange={(e) => handleContentChange(e.target.value)}
                  placeholder="Desenvolva sua redação aqui seguindo a estrutura dissertativo-argumentativa: introdução com tese, desenvolvimento com argumentos e conclusão com proposta de intervenção..."
                  className="min-h-[400px] resize-none"
                  data-testid="essay-content"
                />
                
                <div className="absolute bottom-3 right-3 flex items-center space-x-4">
                  <span className={`text-sm font-medium ${getWordCountColor()}`} data-testid="word-count">
                    {wordCount}/400 palavras
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  <Badge variant={wordCount >= 200 && wordCount <= 400 ? "default" : "destructive"}>
                    {wordCount >= 200 && wordCount <= 400 ? "Extensão adequada" : "Ajustar extensão"}
                  </Badge>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    onClick={handleSave}
                    disabled={saveEssayMutation.isPending}
                    data-testid="save-essay"
                  >
                    <i className="fas fa-save mr-2"></i>
                    {saveEssayMutation.isPending ? "Salvando..." : "Salvar"}
                  </Button>
                  <Button 
                    onClick={handleCorrect}
                    disabled={correctEssayMutation.isPending}
                    data-testid="correct-essay"
                  >
                    <i className="fas fa-robot mr-2"></i>
                    {correctEssayMutation.isPending ? "Corrigindo..." : "Corrigir com IA"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Feedback Section */}
        <div className="space-y-6">
          {/* Writing Stats */}
          <Card className="glass-effect neon-border">
            <CardHeader>
              <CardTitle className="text-lg">Estatísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Palavras</span>
                <span className="font-medium" data-testid="stats-words">{wordCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Parágrafos</span>
                <span className="font-medium" data-testid="stats-paragraphs">
                  {content.split('\n\n').filter(p => p.trim().length > 0).length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Linhas</span>
                <span className="font-medium" data-testid="stats-lines">
                  {content.split('\n').filter(l => l.trim().length > 0).length}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Feedback Results */}
          {feedback && score && (
            <Card className="glass-effect neon-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <i className="fas fa-star text-accent mr-2"></i>
                  Resultado da Correção
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2" data-testid="essay-score">
                    {score} pontos
                  </div>
                  <Progress value={(score / 1000) * 100} className="mb-4" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Tese</span>
                    <span className="font-medium text-primary">{feedback.tese}/100</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Argumentação</span>
                    <span className="font-medium text-primary">{feedback.argumentacao}/100</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Coesão</span>
                    <span className="font-medium text-primary">{feedback.coesao}/100</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Repertório</span>
                    <span className="font-medium text-primary">{feedback.repertorio}/100</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Intervenção</span>
                    <span className="font-medium text-primary">{feedback.intervencao}/100</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Comentários:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {feedback.comments.map((comment, index) => (
                      <li key={index} className="flex items-start">
                        <i className="fas fa-check text-green-400 mr-2 mt-1 text-xs"></i>
                        {comment}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Writing Tips */}
          <Card className="glass-effect neon-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <i className="fas fa-lightbulb text-orange-500 mr-2"></i>
                Dicas Rápidas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <i className="fas fa-chevron-right text-accent mr-2 mt-1 text-xs"></i>
                  Use conectivos para ligar ideias
                </li>
                <li className="flex items-start">
                  <i className="fas fa-chevron-right text-accent mr-2 mt-1 text-xs"></i>
                  Mantenha parágrafos equilibrados
                </li>
                <li className="flex items-start">
                  <i className="fas fa-chevron-right text-accent mr-2 mt-1 text-xs"></i>
                  Apresente repertório diversificado
                </li>
                <li className="flex items-start">
                  <i className="fas fa-chevron-right text-accent mr-2 mt-1 text-xs"></i>
                  Detalhe sua proposta de solução
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
