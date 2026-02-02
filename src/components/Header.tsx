import { Shield, Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-teal to-emerald blur-lg opacity-50" />
              <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-navy to-navy-light shadow-lg">
                <Shield className="h-6 w-6 text-accent" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-foreground">
                Alt<span className="text-accent">Score</span>
              </h1>
              <p className="text-xs text-muted-foreground">
                Explainable Credit Scoring
              </p>
            </div>
          </div>

          {/* Tagline Badge */}
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-foreground">
              Financial Inclusion Through AI
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
