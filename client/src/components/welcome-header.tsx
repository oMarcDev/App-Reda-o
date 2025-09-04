export default function WelcomeHeader() {
  return (
    <div className="mb-8" data-testid="welcome-header">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
        Bem-vindo, Futuro Nota 1000! 🎯
      </h1>
      <p className="text-muted-foreground text-lg">
        Sua jornada para dominar a redação do ENEM começa aqui
      </p>
    </div>
  );
}
