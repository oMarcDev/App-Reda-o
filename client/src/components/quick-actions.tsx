import { Link } from "wouter";

export default function QuickActions() {
  const actions = [
    {
      title: "Nova Redação",
      subtitle: "Comece a escrever",
      detail: "Modo foco disponível",
      icon: "fas fa-edit",
      color: "primary",
      path: "/editor",
    },
    {
      title: "Microdesafio",
      subtitle: "10 min práticos",
      detail: "Escreva uma introdução",
      icon: "fas fa-dumbbell",
      color: "accent",
      path: "/practice",
    },
    {
      title: "Guia Completo",
      subtitle: "Estrutura ENEM",
      detail: "Exemplos nota 1000",
      icon: "fas fa-book",
      color: "blue-500",
      path: "/guide",
    },
    {
      title: "Correção IA",
      subtitle: "Feedback instantâneo",
      detail: "Nota simulada em tempo real",
      icon: "fas fa-robot",
      color: "green-500",
      path: "/editor?mode=correction",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8" data-testid="quick-actions">
      {actions.map((action, index) => (
        <Link key={index} href={action.path}>
          <a 
            className="glass-effect rounded-xl p-6 neon-border hover:neon-glow hover:scale-105 transition-all duration-300 text-left group block"
            data-testid={`quick-action-${action.title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="flex items-center mb-4">
              <div className={`w-12 h-12 rounded-lg bg-${action.color}/20 flex items-center justify-center mr-4 group-hover:bg-${action.color}/40 transition-all duration-300`}>
                <i className={`${action.icon} text-${action.color} text-xl`}></i>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{action.title}</h3>
                <p className="text-muted-foreground text-sm">{action.subtitle}</p>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              {action.detail}
            </div>
          </a>
        </Link>
      ))}
    </div>
  );
}
