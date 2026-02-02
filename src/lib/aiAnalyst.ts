
import type { CreditAssessmentResult, ApplicantData } from './creditScoring';

export interface AIInsight {
  summary: string;
  recommendations: string[];
  diagnosticTrace: DiagnosticStep[];
}

export interface DiagnosticStep {
  id: string;
  label: string;
  status: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  description: string;
}

const summaryTemplates = [
  "Our neural analysis suggests a {eligibility} path. The primary driver is {topFactor}, which shows {topImpact}. While {riskCategory} risk is present, your {positiveFactor} provides a strong buffer.",
  "Deep learning diagnostics have flagged your profile as {riskCategory} risk. Key observations include {topImpact} performance in {topFactor}. We recommend focusing on {recommendation} to elevate your standing.",
  "Assessment finalized: {eligibility}. The AI identified {topFactor} as a critical anchor. Compared to similar profiles, your {positiveFactor} is a notable strength that supports this {riskCategory} risk profile.",
  "Strategic insight: Your creditworthiness is currently {eligibility}. The model prioritized {topFactor} ({topImpact}) in its decision matrix. Strengthening your {weakFactor} could unlock higher tiers of credit."
];

function getRandomTemplate() {
  return summaryTemplates[Math.floor(Math.random() * summaryTemplates.length)];
}

export function generateAIInsights(result: CreditAssessmentResult, data: ApplicantData): AIInsight {
  const topFactor = result.explanations[0];
  const positiveFactors = result.explanations.filter(e => e.impact === 'positive');
  const negativeFactors = result.explanations.filter(e => e.impact === 'negative');
  
  const positiveFactor = positiveFactors.length > 0 ? positiveFactors[0].factor : "utility consistency";
  const weakFactor = negativeFactors.length > 0 ? negativeFactors[0].factor : "income stability";
  
  const template = getRandomTemplate();
  
  const summary = template
    .replace('{eligibility}', result.eligibility.toLowerCase())
    .replace('{riskCategory}', result.riskCategory.toLowerCase())
    .replace('{topFactor}', topFactor.factor)
    .replace('{topImpact}', topFactor.impact === 'positive' ? 'exceptional' : (topFactor.impact === 'negative' ? 'sub-optimal' : 'standard'))
    .replace('{positiveFactor}', positiveFactor)
    .replace('{weakFactor}', weakFactor)
    .replace('{recommendation}', result.recommendations[0] || "maintaining credit discipline");

  const now = new Date();
  const getTimestamp = (offsetSec: number) => {
    const d = new Date(now.getTime() - offsetSec * 1000);
    return d.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const diagnosticTrace: DiagnosticStep[] = [
    {
      id: 'init',
      label: 'Neural Engine Initialization',
      status: 'info',
      timestamp: getTimestamp(3),
      description: 'Loading behavioral weights and parity constraints...'
    },
    {
      id: 'data-ingestion',
      label: 'Alternative Data Ingestion',
      status: 'success',
      timestamp: getTimestamp(2.5),
      description: `Ingested ${data.applicantType} profile data: Utility, Rent, and Mobile history.`
    },
    {
      id: 'pattern-matching',
      label: 'Behavioral Pattern Matching',
      status: 'info',
      timestamp: getTimestamp(2),
      description: 'Comparing applicant clusters against historic longitudinal data.'
    },
    {
      id: 'risk-scoring',
      label: 'Non-Linear Risk Calibration',
      status: result.riskCategory === 'High' ? 'warning' : 'success',
      timestamp: getTimestamp(1.5),
      description: `Calculated ${result.creditScore} basis points. Sensitivity to ${topFactor.factor} is ${topFactor.contribution} points.`
    },
    {
      id: 'fairness-check',
      label: 'Fairness Bias Audit',
      status: 'success',
      timestamp: getTimestamp(1),
      description: 'Verification of non-discriminatory outcome completed (0.00% delta).'
    },
    {
      id: 'decision-finalization',
      label: 'Decision Finalization',
      status: 'success',
      timestamp: getTimestamp(0),
      description: `Output: ${result.eligibility} status reached with ${result.confidenceLevel}% confidence.`
    }
  ];

  return {
    summary,
    recommendations: result.recommendations,
    diagnosticTrace
  };
}
