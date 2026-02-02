// AltScore - Explainable Credit Scoring Engine
// Uses transparent, interpretable algorithms with clear factor weights

export type ApplicantType = 'Standard' | 'Student';
export type Country = 'USA' | 'India' | 'UK' | 'Canada' | 'Australia';

export interface ApplicantData {
  applicantType: ApplicantType;
  country: Country;
  utilityPaymentConsistency: number; // 0-1
  rentPaymentConsistency: number; // 0-1
  mobileBillTimeliness: number; // 0-1
  incomeStability: number; // 0-1
  employmentDurationMonths: number;
  monthlyIncome: number;
}

export interface FactorExplanation {
  factor: string;
  value: number;
  impact: 'positive' | 'negative' | 'neutral';
  contribution: number;
  description: string;
}

export interface CreditAssessmentResult {
  creditScore: number;
  riskCategory: 'Low' | 'Medium' | 'High';
  eligibility: 'Approved' | 'Review' | 'Rejected';
  explanations: FactorExplanation[];
  confidenceLevel: number;
  recommendations: string[];
  country: Country;
  scoreRange: { min: number; max: number };
  partnerBanks: string[];
}

// Dynamic factor weights
const WEIGHTS = {
  Standard: {
    utilityPaymentConsistency: 0.20,
    rentPaymentConsistency: 0.25,
    mobileBillTimeliness: 0.15,
    incomeStability: 0.20,
    employmentDuration: 0.10,
    monthlyIncome: 0.10,
  },
  Student: {
    utilityPaymentConsistency: 0.35,
    rentPaymentConsistency: 0.40,
    mobileBillTimeliness: 0.25,
    incomeStability: 0.0, // Ignored
    employmentDuration: 0.0, // Ignored
    monthlyIncome: 0.0, // Ignored
  }
};

// Country-specific score ranges and partner banks
const COUNTRY_CONFIG = {
  USA: {
    scoreMin: 300,
    scoreMax: 850,
    partnerBanks: ['Chase', 'Bank of America', 'Wells Fargo', 'Citibank', 'Capital One']
  },
  India: {
    scoreMin: 300,
    scoreMax: 900,
    partnerBanks: ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra']
  },
  UK: {
    scoreMin: 0,
    scoreMax: 999,
    partnerBanks: ['Barclays', 'HSBC', 'Lloyds', 'NatWest', 'Santander']
  },
  Canada: {
    scoreMin: 300,
    scoreMax: 900,
    partnerBanks: ['RBC', 'TD Bank', 'Scotiabank', 'BMO', 'CIBC']
  },
  Australia: {
    scoreMin: 0,
    scoreMax: 1200,
    partnerBanks: ['Commonwealth Bank', 'Westpac', 'ANZ', 'NAB', 'Macquarie']
  }
};

// Normalize employment duration (cap at 60 months for full score)
function normalizeEmploymentDuration(months: number): number {
  return Math.min(months / 60, 1);
}

// Normalize monthly income (using sigmoid-like scaling)
function normalizeIncome(income: number): number {
  // Assumes baseline of 10,000 and ceiling benefit at 100,000
  const normalized = (income - 10000) / 90000;
  return Math.max(0, Math.min(1, normalized));
}

// Calculate individual factor contribution
function calculateFactorScore(
  value: number,
  weight: number,
  factorName: string,
  scoreRange: number
): { score: number; explanation: FactorExplanation | null } {
  // If weight is 0, skip this factor
  if (weight <= 0) return { score: 0, explanation: null };

  const contribution = value * weight * scoreRange;

  let impact: 'positive' | 'negative' | 'neutral';
  if (value >= 0.7) impact = 'positive';
  else if (value <= 0.4) impact = 'negative';
  else impact = 'neutral';

  const descriptions: Record<string, (v: number) => string> = {
    utilityPaymentConsistency: (v) =>
      v >= 0.7 ? 'Excellent utility bill payment history shows financial responsibility' :
        v >= 0.4 ? 'Moderate utility payment consistency - room for improvement' :
          'Inconsistent utility payments indicate potential cash flow issues',
    rentPaymentConsistency: (v) =>
      v >= 0.7 ? 'Strong rent payment record demonstrates reliability' :
        v >= 0.4 ? 'Some irregularities in rent payments noted' :
          'Frequent late or missed rent payments detected',
    mobileBillTimeliness: (v) =>
      v >= 0.7 ? 'Timely mobile bill payments reflect good financial habits' :
        v >= 0.4 ? 'Occasional delays in mobile bill payments' :
          'Consistent delays in mobile bill payments',
    incomeStability: (v) =>
      v >= 0.7 ? 'Stable income pattern supports creditworthiness' :
        v >= 0.4 ? 'Some income volatility observed' :
          'Highly variable income presents repayment risk',
    employmentDuration: (v) =>
      v >= 0.7 ? 'Extended employment tenure indicates stability' :
        v >= 0.4 ? 'Moderate employment duration' :
          'Short employment history limits assessment confidence',
    monthlyIncome: (v) =>
      v >= 0.7 ? 'Strong income level relative to typical obligations' :
        v >= 0.4 ? 'Adequate income for moderate obligations' :
          'Income level may constrain borrowing capacity',
  };

  const factorLabels: Record<string, string> = {
    utilityPaymentConsistency: 'Utility Payment History',
    rentPaymentConsistency: 'Rent Payment History',
    mobileBillTimeliness: 'Mobile Bill Timeliness',
    incomeStability: 'Income Stability',
    employmentDuration: 'Employment Duration',
    monthlyIncome: 'Monthly Income Level',
  };

  return {
    score: contribution,
    explanation: {
      factor: factorLabels[factorName] || factorName,
      value: Math.round(value * 100),
      impact,
      contribution: Math.round(contribution),
      description: descriptions[factorName]?.(value) || '',
    },
  };
}

// Main credit assessment function
export function assessCredit(applicant: ApplicantData): CreditAssessmentResult {
  const applicantType = applicant.applicantType || 'Standard';
  const country = applicant.country || 'India';
  const weights = WEIGHTS[applicantType];
  const countryConfig = COUNTRY_CONFIG[country];
  const scoreRange = countryConfig.scoreMax - countryConfig.scoreMin;

  const normalizedEmployment = normalizeEmploymentDuration(applicant.employmentDurationMonths);
  const normalizedIncome = normalizeIncome(applicant.monthlyIncome);

  // Calculate each factor's contribution
  const factorResults = [
    calculateFactorScore(applicant.utilityPaymentConsistency, weights.utilityPaymentConsistency, 'utilityPaymentConsistency', scoreRange),
    calculateFactorScore(applicant.rentPaymentConsistency, weights.rentPaymentConsistency, 'rentPaymentConsistency', scoreRange),
    calculateFactorScore(applicant.mobileBillTimeliness, weights.mobileBillTimeliness, 'mobileBillTimeliness', scoreRange),
    calculateFactorScore(applicant.incomeStability, weights.incomeStability, 'incomeStability', scoreRange),
    calculateFactorScore(normalizedEmployment, weights.employmentDuration, 'employmentDuration', scoreRange),
    calculateFactorScore(normalizedIncome, weights.monthlyIncome, 'monthlyIncome', scoreRange),
  ];

  // Filter out null explanations (factors with 0 weight)
  const factors = factorResults.filter(f => f.explanation !== null);

  // Sum all contributions and add base score
  const totalContribution = factors.reduce((sum, f) => sum + (f.score || 0), 0);
  const creditScore = Math.round(countryConfig.scoreMin + totalContribution);

  // Determine risk category
  let riskCategory: 'Low' | 'Medium' | 'High';
  if (creditScore >= 700) riskCategory = 'Low';
  else if (creditScore >= 550) riskCategory = 'Medium';
  else riskCategory = 'High';

  // Determine eligibility
  let eligibility: 'Approved' | 'Review' | 'Rejected';

  // Custom eligibility logic for students
  if (applicantType === 'Student') {
    if (creditScore >= 620 && applicant.rentPaymentConsistency >= 0.75) {
      eligibility = 'Approved';
    } else if (creditScore >= 480) {
      eligibility = 'Review';
    } else {
      eligibility = 'Rejected';
    }
  } else {
    // Standard eligibility
    if (creditScore >= 650 && applicant.incomeStability >= 0.5) {
      eligibility = 'Approved';
    } else if (creditScore >= 500) {
      eligibility = 'Review';
    } else {
      eligibility = 'Rejected';
    }
  }

  // Calculate confidence level based on data quality (of weighted factors)
  const weightedFieldValues = [
    weights.utilityPaymentConsistency > 0 ? applicant.utilityPaymentConsistency : null,
    weights.rentPaymentConsistency > 0 ? applicant.rentPaymentConsistency : null,
    weights.mobileBillTimeliness > 0 ? applicant.mobileBillTimeliness : null,
    weights.incomeStability > 0 ? applicant.incomeStability : null,
  ].filter(v => v !== null);

  const dataQuality = weightedFieldValues.filter(v => v !== null && v! > 0).length / weightedFieldValues.length;
  const confidenceLevel = Math.round(65 + dataQuality * 35);

  // Generate recommendations
  const recommendations: string[] = [];
  const explanations = factors.map(f => f.explanation as FactorExplanation);

  const negativeFactors = explanations.filter(e => e.impact === 'negative');
  negativeFactors.forEach(factor => {
    if (factor.factor === 'Utility Payment History') {
      recommendations.push('Improve utility payment consistency over the next 3-6 months');
    } else if (factor.factor === 'Rent Payment History') {
      recommendations.push('Establish consistent rent payment track record');
    } else if (factor.factor === 'Income Stability') {
      recommendations.push('Consider demonstrating income stability through additional documentation');
    } else if (factor.factor === 'Employment Duration') {
      recommendations.push('Longer employment tenure will strengthen your profile');
    }
  });

  if (recommendations.length === 0) {
    recommendations.push('Maintain current positive financial behaviors');
  }

  return {
    creditScore: Math.max(countryConfig.scoreMin, Math.min(countryConfig.scoreMax, creditScore)),
    riskCategory,
    eligibility,
    explanations,
    confidenceLevel,
    recommendations,
    country,
    scoreRange: { min: countryConfig.scoreMin, max: countryConfig.scoreMax },
    partnerBanks: countryConfig.partnerBanks,
  };
}

// Generate demo scenarios
export const demoScenarios = {
  studentApplicant: {
    name: 'Student Applicant',
    description: 'First-time borrower with limited credit history but strong rental payments',
    data: {
      applicantType: 'Student',
      country: 'India',
      utilityPaymentConsistency: 0.75,
      rentPaymentConsistency: 0.85,
      mobileBillTimeliness: 0.80,
      incomeStability: 0.0,
      employmentDurationMonths: 0,
      monthlyIncome: 0,
    } as ApplicantData,
  },
  migrantWorker: {
    name: 'Migrant Worker',
    description: 'New to formal economy with strong utility payments but short employment',
    data: {
      applicantType: 'Standard',
      country: 'India',
      utilityPaymentConsistency: 0.90,
      rentPaymentConsistency: 0.70,
      mobileBillTimeliness: 0.85,
      incomeStability: 0.60,
      employmentDurationMonths: 6,
      monthlyIncome: 35000,
    } as ApplicantData,
  },
  gigWorker: {
    name: 'Gig Economy Worker',
    description: 'Variable income but excellent payment discipline',
    data: {
      applicantType: 'Standard',
      country: 'India',
      utilityPaymentConsistency: 0.95,
      rentPaymentConsistency: 0.88,
      mobileBillTimeliness: 0.92,
      incomeStability: 0.40,
      employmentDurationMonths: 24,
      monthlyIncome: 45000,
    } as ApplicantData,
  },
};
