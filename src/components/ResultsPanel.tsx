import { ScoreGauge } from './ScoreGauge';
import { FactorCard } from './FactorCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Shield,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Lightbulb,
  BarChart3,
  FileText,
  Download,
  Search,
  CheckCircle,
  Cpu
} from 'lucide-react';
import type { CreditAssessmentResult } from '@/lib/creditScoring';
import { cn } from '@/lib/utils';
import { AIDiagnostics } from './AIDiagnostics';
import { BankVisibility } from './BankVisibility';
import { BankInterpretations } from './BankInterpretations';
import { LoanProducts } from './LoanProducts';
import { PeerComparisonCard } from './PeerComparisonCard';
import type { AIInsight } from '@/lib/aiAnalyst';
import { getBankInterpretations, getLoanProducts, getPeerComparison } from '@/lib/bankInterpretations';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ResultsPanelProps {
  result: CreditAssessmentResult;
  aiInsight: AIInsight | null;
}

export function ResultsPanel({ result, aiInsight }: ResultsPanelProps) {
  // Generate bank interpretations and additional insights
  const bankInterpretations = getBankInterpretations(result.creditScore, result.country, result.partnerBanks);
  const loanProducts = getLoanProducts(result.creditScore, result.country);
  const peerComparison = getPeerComparison(result.creditScore, result.country);

  const getEligibilityConfig = () => {
    switch (result.eligibility) {
      case 'Approved':
        return {
          icon: CheckCircle2,
          color: 'bg-success text-success-foreground',
          borderColor: 'border-success/30',
          bgColor: 'bg-success/5',
        };
      case 'Review':
        return {
          icon: AlertTriangle,
          color: 'bg-warning text-warning-foreground',
          borderColor: 'border-warning/30',
          bgColor: 'bg-warning/5',
        };
      default:
        return {
          icon: XCircle,
          color: 'bg-danger text-danger-foreground',
          borderColor: 'border-danger/30',
          bgColor: 'bg-danger/5',
        };
    }
  };

  const getRiskConfig = () => {
    switch (result.riskCategory) {
      case 'Low':
        return { color: 'bg-success/10 text-success border-success/20' };
      case 'Medium':
        return { color: 'bg-warning/10 text-warning border-warning/20' };
      default:
        return { color: 'bg-danger/10 text-danger border-danger/20' };
    }
  };

  const eligibilityConfig = getEligibilityConfig();
  const riskConfig = getRiskConfig();
  const EligibilityIcon = eligibilityConfig.icon;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Main Score Card */}
      <Card className={cn(
        'border-2 shadow-xl overflow-hidden',
        eligibilityConfig.borderColor
      )}>
        <div className={cn('p-6', eligibilityConfig.bgColor)}>
          <div className="flex flex-col lg:flex-row items-center gap-6">
            {/* Score Gauge */}
            <div className="flex-shrink-0 animate-score-reveal">
              <ScoreGauge score={result.creditScore} />
            </div>

            {/* Score Details */}
            <div className="flex-1 text-center lg:text-left space-y-4">
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-2">
                  Credit Assessment Complete
                </h2>
                <p className="text-muted-foreground">
                  Based on alternative financial data analysis
                </p>
              </div>

              {/* Status Badges */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <Badge
                  className={cn(
                    'px-4 py-2 text-sm font-semibold',
                    eligibilityConfig.color
                  )}
                >
                  <EligibilityIcon className="h-4 w-4 mr-1.5" />
                  {result.eligibility}
                </Badge>

                <Badge
                  variant="outline"
                  className={cn('px-4 py-2 text-sm font-semibold border', riskConfig.color)}
                >
                  <Shield className="h-4 w-4 mr-1.5" />
                  {result.riskCategory} Risk
                </Badge>

                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm font-semibold border-accent/30 bg-accent/5 text-accent"
                >
                  <BarChart3 className="h-4 w-4 mr-1.5" />
                  {result.confidenceLevel}% Confidence
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* AI Analyst Section */}
      {aiInsight && (
        <Card className="border shadow-md overflow-hidden border-accent/20">
          <CardHeader className="pb-4 bg-accent/5">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-accent/10">
                <Cpu className="h-5 w-5 text-accent" />
              </div>
              <CardTitle className="font-display">AI Specialist Review</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <AIDiagnostics insight={aiInsight} />
          </CardContent>
        </Card>
      )}

      {/* Explanations Section */}
      <Card className="border shadow-md">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-accent/10">
              <Search className="h-5 w-5 text-accent" />
            </div>
            <CardTitle className="font-display">Score Breakdown</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {result.explanations.map((explanation, index) => (
              <FactorCard
                key={explanation.factor}
                factor={explanation}
                index={index}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bank Visibility Section */}
      <BankVisibility
        country={result.country}
        partnerBanks={result.partnerBanks}
        scoreRange={result.scoreRange}
      />

      {/* Bank-Specific Interpretations */}
      <BankInterpretations interpretations={bankInterpretations} />

      {/* Loan Product Eligibility */}
      <LoanProducts products={loanProducts} />

      {/* Peer Comparison */}
      <PeerComparisonCard comparison={peerComparison} />

      {/* Recommendations Section */}
      <Card className="border shadow-md">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-warning/10">
              <Lightbulb className="h-5 w-5 text-warning" />
            </div>
            <CardTitle className="font-display">Actionable Recommendations</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {result.recommendations.map((rec, index) => (
              <li
                key={index}
                className={cn(
                  'flex items-start gap-3 p-3 rounded-lg bg-secondary/50',
                  'animate-slide-in-right'
                )}
                style={{ animationDelay: `${(result.explanations.length + index) * 100}ms` }}
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </span>
                <span className="text-foreground">{rec}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Review & Download Section */}
      <Card className="border-2 border-primary/20 bg-primary/5 shadow-lg">
        <CardContent className="py-8 flex flex-col items-center text-center space-y-4">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <CheckCircle className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-foreground">Final Report Ready</h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto mt-1">
              Your comprehensive credit assessment including AI diagnostics and trend graphs is ready for review.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="default"
              className="px-8 py-6 rounded-xl font-bold text-lg bg-gradient-to-r from-navy to-navy-light hover:from-navy-light hover:to-teal shadow-lg hover:scale-105 transition-all duration-300"
              onClick={() => {
                const reportContent = `AltScore Credit Assessment Report\nDate: ${new Date().toLocaleDateString()}\nScore: ${result.creditScore}\nStatus: ${result.eligibility}\nAI Summary: ${aiInsight?.summary}`;
                const blob = new Blob([reportContent], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `altscore_report_${Date.now()}.txt`;
                a.click();
                URL.revokeObjectURL(url);
                toast.success("Detailed report downloaded successfully");
              }}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Detailed Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
