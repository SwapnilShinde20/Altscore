import { 
  Users, 
  Brain, 
  FileCheck, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const features = [
    {
      icon: Users,
      title: 'Financial Inclusion',
      description: 'Serve the unbanked and underbanked populations',
    },
    {
      icon: Brain,
      title: 'Transparent AI',
      description: 'No black-box models — every decision explained',
    },
    {
      icon: FileCheck,
      title: 'Alternative Data',
      description: 'Utility bills, rent, mobile payments & more',
    },
    {
      icon: ShieldCheck,
      title: 'Fair & Ethical',
      description: 'No protected attributes, behavior-based only',
    },
  ];

  return (
    <section className="relative overflow-hidden py-12 lg:py-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy/5 via-transparent to-teal/5" />
      
      {/* Floating shapes */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-teal/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-navy/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            <ShieldCheck className="h-4 w-4" />
            NBFC-Ready Alternative Credit Scoring
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
            Credit Scoring{' '}
            <span className="text-gradient bg-gradient-to-r from-navy via-navy-light to-teal">
              Without Credit History
            </span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empower first-time borrowers, students, migrants, and gig workers with 
            explainable AI-powered credit assessments based on alternative financial data.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                'group relative p-4 rounded-xl bg-card border shadow-sm',
                'hover:shadow-md hover:-translate-y-1 transition-all duration-300',
                'animate-slide-up'
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center text-center gap-2">
                <div className="p-2.5 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-sm text-foreground">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-10">
          <div className="flex items-center gap-2 text-muted-foreground text-sm animate-bounce">
            <span>Start Assessment Below</span>
            <ArrowRight className="h-4 w-4 rotate-90" />
          </div>
        </div>
      </div>
    </section>
  );
}
