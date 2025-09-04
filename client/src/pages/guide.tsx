import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Guide() {
  const guideTopics = [
    {
      title: "Estrutura Dissertativo-Argumentativo",
      icon: "fas fa-list-ol",
      content: [
        "Introdução: Apresentação do tema e tese clara",
        "Desenvolvimento: 2 parágrafos com argumentos sólidos",
        "Conclusão: Retomada da tese e proposta de intervenção",
      ],
    },
    {
      title: "Competências do ENEM",
      icon: "fas fa-star",
      content: [
        "Domínio da escrita formal da língua portuguesa",
        "Compreender a proposta de redação e aplicar conceitos",
        "Selecionar, relacionar, organizar e interpretar informações",
        "Demonstrar conhecimento dos mecanismos linguísticos",
        "Elaborar proposta de intervenção respeitando direitos humanos",
      ],
    },
    {
      title: "Conectivos Essenciais",
      icon: "fas fa-link",
      content: [
        "Adição: além disso, ademais, também",
        "Oposição: entretanto, todavia, contudo",
        "Causa: porque, pois, uma vez que",
        "Consequência: portanto, assim, logo",
        "Conclusão: enfim, em suma, por fim",
      ],
    },
  ];

  const examples = [
    {
      title: "Introdução Modelo",
      content: "A democratização do acesso à internet no Brasil, embora represente um avanço significativo para a sociedade contemporânea, ainda enfrenta obstáculos que impedem sua total efetivação. Nesse cenário, verifica-se que a desigualdade social e a falta de infraestrutura adequada constituem os principais entraves para a universalização digital no país.",
      highlights: ["tese", "contextualização", "problematização"],
    },
    {
      title: "Conclusão Modelo",
      content: "Portanto, é evidente que a democratização do acesso à internet no Brasil demanda ações coordenadas entre Estado e sociedade. O Ministério das Comunicações deve implementar políticas públicas de expansão da infraestrutura digital em regiões carentes, por meio de parcerias público-privadas e investimento em tecnologia. Somente assim será possível garantir que todos os cidadãos brasileiros tenham acesso igualitário às oportunidades do mundo digital.",
      highlights: ["retomada", "proposta", "detalhamento", "finalização"],
    },
  ];

  return (
    <main className="container mx-auto px-4 py-8 relative z-10" data-testid="guide-page">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Guia Completo de Redação 📚
        </h1>
        <p className="text-muted-foreground text-lg">
          Domine a estrutura dissertativo-argumentativa do ENEM
        </p>
      </div>

      {/* Guide Topics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {guideTopics.map((topic, index) => (
          <Card key={index} className="glass-effect neon-border hover:neon-glow transition-all duration-300" data-testid={`guide-topic-${index}`}>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <i className={`${topic.icon} text-primary mr-3`}></i>
                {topic.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {topic.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-sm text-muted-foreground flex items-start">
                    <i className="fas fa-chevron-right text-accent mr-2 mt-1 text-xs"></i>
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Examples Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-6 flex items-center">
          <i className="fas fa-lightbulb text-accent mr-3"></i>
          Exemplos Comentados
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {examples.map((example, index) => (
            <Card key={index} className="glass-effect neon-border" data-testid={`example-${index}`}>
              <CardHeader>
                <CardTitle className="text-lg text-foreground">{example.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {example.content}
                </p>
                <Separator className="my-4" />
                <div className="flex flex-wrap gap-2">
                  {example.highlights.map((highlight, highlightIndex) => (
                    <Badge key={highlightIndex} variant="secondary" className="text-xs">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <Card className="glass-effect neon-border">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <i className="fas fa-trophy text-primary mr-3"></i>
            Dicas de Ouro para Nota 1000
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 text-accent">✅ O que fazer:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-400 mr-2 mt-1 text-xs"></i>
                  Use repertório sociocultural diversificado
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-400 mr-2 mt-1 text-xs"></i>
                  Mantenha coerência entre argumentos
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-400 mr-2 mt-1 text-xs"></i>
                  Detalhe sua proposta de intervenção
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-400 mr-2 mt-1 text-xs"></i>
                  Respeite os direitos humanos
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-red-400">❌ Evite:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <i className="fas fa-times text-red-400 mr-2 mt-1 text-xs"></i>
                  Copiar trechos dos textos motivadores
                </li>
                <li className="flex items-start">
                  <i className="fas fa-times text-red-400 mr-2 mt-1 text-xs"></i>
                  Generalizar sem fundamentação
                </li>
                <li className="flex items-start">
                  <i className="fas fa-times text-red-400 mr-2 mt-1 text-xs"></i>
                  Propor soluções utópicas
                </li>
                <li className="flex items-start">
                  <i className="fas fa-times text-red-400 mr-2 mt-1 text-xs"></i>
                  Usar linguagem informal ou gírias
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
