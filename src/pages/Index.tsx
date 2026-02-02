import { useState } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { AssessmentForm } from '@/components/AssessmentForm';
import { ResultsPanel } from '@/components/ResultsPanel';
import { assessCredit, type ApplicantData, type CreditAssessmentResult } from '@/lib/creditScoring';
import { generateAIInsights, type AIInsight } from '@/lib/aiAnalyst';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Scale, Users } from 'lucide-react';

const Index = () => {
  const [result, setResult] = useState<CreditAssessmentResult | null>(null);
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAssess = (data: ApplicantData) => {
    setIsLoading(true);

    // Simulate API call delay for realistic feel
    setTimeout(() => {
      const assessment = assessCredit(data);
      const insight = generateAIInsights(assessment, data);

      setResult(assessment);
      setAiInsight(insight);
      setIsLoading(false);

      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }, 1200); // Increased slightly for "Neural Engine" feel
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      <main className="container mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Assessment Form */}
          <div className="lg:sticky lg:top-24">
            <AssessmentForm onAssess={handleAssess} isLoading={isLoading} />
          </div>

          {/* Results Panel */}
          <div id="results">
            {result ? (
              <ResultsPanel result={result} aiInsight={aiInsight} />
            ) : (
              <Card className="border-2 border-dashed bg-card/50">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="p-4 rounded-full bg-secondary mb-4">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No Assessment Yet
                  </h3>
                  <p className="text-muted-foreground max-w-sm">
                    Enter applicant data and click "Assess Creditworthiness" to generate
                    an explainable credit score with detailed factor analysis.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Explainability Section */}
        <section className="mt-16 pt-16 border-t">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
              Built for Trust & Transparency
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              AltScore uses interpretable machine learning to ensure every credit decision
              can be explained, audited, and understood.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex p-3 rounded-xl bg-success/10 text-success mb-4">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Fair Scoring</h3>
              <p className="text-sm text-muted-foreground">
                No protected attributes used. Scoring based purely on financial behavior patterns.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex p-3 rounded-xl bg-accent/10 text-accent mb-4">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Clear Explanations</h3>
              <p className="text-sm text-muted-foreground">
                Every score comes with human-readable explanations of contributing factors.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex p-3 rounded-xl bg-warning/10 text-warning mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Inclusive Design</h3>
              <p className="text-sm text-muted-foreground">
                Designed for first-time borrowers, migrants, and gig workers without credit history.
              </p>
            </Card>
          </div>
        </section>

        {/* Footer Note */}
        <footer className="mt-16 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            AltScore Demo — Explainable Credit Scoring for Financial Inclusion
          </p>
          <p className="text-xs text-muted-foreground/70 mt-1">
            This is a demonstration system. Not for production credit decisions.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
