import { Link, useLocation } from "wouter";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Navbar() {
  const [location] = useLocation();
  const isMobile = useIsMobile();

  const navItems = [
    { path: "/dashboard", icon: "fas fa-chart-line", label: "Dashboard" },
    { path: "/guide", icon: "fas fa-book", label: "Guia" },
    { path: "/editor", icon: "fas fa-edit", label: "Editor" },
    { path: "/practice", icon: "fas fa-dumbbell", label: "Prática" },
  ];

  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 glass-effect border-t border-border md:hidden z-40">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a 
                className={`flex flex-col items-center py-2 px-3 transition-colors duration-300 ${
                  location === item.path ? "text-primary" : "text-muted-foreground"
                }`}
                data-testid={`nav-mobile-${item.label.toLowerCase()}`}
              >
                <i className={`${item.icon} text-lg mb-1`}></i>
                <span className="text-xs">{item.label}</span>
              </a>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <nav className="relative z-50 glass-effect border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center space-x-4" data-testid="logo">
              <div className="text-2xl font-bold text-primary neon-glow">
                <i className="fas fa-graduation-cap mr-2"></i>
                Redação Nota 1000
              </div>
            </a>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a 
                  className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
                    location === item.path 
                      ? "bg-primary/20 text-primary border border-primary/30 neon-glow" 
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <i className={`${item.icon} mr-2`}></i>
                  {item.label}
                </a>
              </Link>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center neon-glow">
                <i className="fas fa-user text-primary-foreground"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
