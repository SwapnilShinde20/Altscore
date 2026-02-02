import type { Country } from './creditScoring';

export interface BankInterpretation {
    bankName: string;
    rating: 'Excellent' | 'Good' | 'Fair' | 'Poor';
    loanEligibility: string[];
    interestRateRange: string;
    maxLoanAmount: string;
    approvalProbability: number;
    notes: string;
}

export interface LoanProduct {
    name: string;
    type: 'Personal Loan' | 'Home Loan' | 'Auto Loan' | 'Credit Card' | 'Business Loan';
    eligible: boolean;
    estimatedRate: string;
    maxAmount: string;
}

export interface PeerComparison {
    percentile: number;
    category: string;
    betterThan: number;
    message: string;
}

// Bank-specific score interpretation logic
const BANK_SCORE_THRESHOLDS = {
    USA: {
        'Chase': { excellent: 750, good: 700, fair: 650 },
        'Bank of America': { excellent: 740, good: 690, fair: 640 },
        'Wells Fargo': { excellent: 760, good: 710, fair: 660 },
        'Citibank': { excellent: 745, good: 695, fair: 645 },
        'Capital One': { excellent: 720, good: 670, fair: 620 },
    },
    India: {
        'HDFC Bank': { excellent: 750, good: 700, fair: 650 },
        'ICICI Bank': { excellent: 760, good: 710, fair: 660 },
        'State Bank of India': { excellent: 730, good: 680, fair: 630 },
        'Axis Bank': { excellent: 740, good: 690, fair: 640 },
        'Kotak Mahindra': { excellent: 755, good: 705, fair: 655 },
    },
    UK: {
        'Barclays': { excellent: 800, good: 700, fair: 600 },
        'HSBC': { excellent: 820, good: 720, fair: 620 },
        'Lloyds': { excellent: 790, good: 690, fair: 590 },
        'NatWest': { excellent: 810, good: 710, fair: 610 },
        'Santander': { excellent: 795, good: 695, fair: 595 },
    },
    Canada: {
        'RBC': { excellent: 760, good: 710, fair: 660 },
        'TD Bank': { excellent: 750, good: 700, fair: 650 },
        'Scotiabank': { excellent: 755, good: 705, fair: 655 },
        'BMO': { excellent: 745, good: 695, fair: 645 },
        'CIBC': { excellent: 740, good: 690, fair: 640 },
    },
    Australia: {
        'Commonwealth Bank': { excellent: 900, good: 750, fair: 600 },
        'Westpac': { excellent: 920, good: 770, fair: 620 },
        'ANZ': { excellent: 910, good: 760, fair: 610 },
        'NAB': { excellent: 895, good: 745, fair: 595 },
        'Macquarie': { excellent: 930, good: 780, fair: 630 },
    },
};

export function getBankInterpretations(score: number, country: Country, banks: string[]): BankInterpretation[] {
    const thresholds = BANK_SCORE_THRESHOLDS[country];

    return banks.map(bank => {
        const bankThreshold: { excellent: number; good: number; fair: number } =
            thresholds[bank as keyof typeof thresholds] || { excellent: 750, good: 700, fair: 650 };

        let rating: BankInterpretation['rating'];
        let loanEligibility: string[];
        let interestRateRange: string;
        let maxLoanAmount: string;
        let approvalProbability: number;
        let notes: string;

        if (score >= bankThreshold.excellent) {
            rating = 'Excellent';
            loanEligibility = ['Premium Credit Cards', 'Home Loans', 'Personal Loans', 'Auto Loans', 'Business Loans'];
            interestRateRange = '6.5% - 8.5%';
            maxLoanAmount = country === 'India' ? '₹50L+' : country === 'USA' ? '$500K+' : '£400K+';
            approvalProbability = 95;
            notes = 'Pre-approved for premium products with best rates';
        } else if (score >= bankThreshold.good) {
            rating = 'Good';
            loanEligibility = ['Standard Credit Cards', 'Personal Loans', 'Auto Loans', 'Small Business Loans'];
            interestRateRange = '9.5% - 12.5%';
            maxLoanAmount = country === 'India' ? '₹25L' : country === 'USA' ? '$250K' : '£200K';
            approvalProbability = 75;
            notes = 'Eligible for most standard products with competitive rates';
        } else if (score >= bankThreshold.fair) {
            rating = 'Fair';
            loanEligibility = ['Secured Credit Cards', 'Small Personal Loans'];
            interestRateRange = '13.5% - 18.5%';
            maxLoanAmount = country === 'India' ? '₹10L' : country === 'USA' ? '$100K' : '£80K';
            approvalProbability = 50;
            notes = 'May require collateral or co-signer for larger amounts';
        } else {
            rating = 'Poor';
            loanEligibility = ['Secured Products Only'];
            interestRateRange = '19%+';
            maxLoanAmount = country === 'India' ? '₹3L' : country === 'USA' ? '$30K' : '£25K';
            approvalProbability = 25;
            notes = 'Limited options available, focus on building credit history';
        }

        return {
            bankName: bank,
            rating,
            loanEligibility,
            interestRateRange,
            maxLoanAmount,
            approvalProbability,
            notes,
        };
    });
}

export function getLoanProducts(score: number, country: Country): LoanProduct[] {
    const products: LoanProduct[] = [
        {
            name: 'Premium Credit Card',
            type: 'Credit Card',
            eligible: score >= 750,
            estimatedRate: '12-18% APR',
            maxAmount: country === 'India' ? '₹5L limit' : '$50K limit',
        },
        {
            name: 'Home Loan',
            type: 'Home Loan',
            eligible: score >= 700,
            estimatedRate: '7.5-9.5%',
            maxAmount: country === 'India' ? '₹1Cr' : '$500K',
        },
        {
            name: 'Personal Loan',
            type: 'Personal Loan',
            eligible: score >= 650,
            estimatedRate: '10.5-14.5%',
            maxAmount: country === 'India' ? '₹15L' : '$75K',
        },
        {
            name: 'Auto Loan',
            type: 'Auto Loan',
            eligible: score >= 640,
            estimatedRate: '8.5-11.5%',
            maxAmount: country === 'India' ? '₹20L' : '$100K',
        },
        {
            name: 'Business Loan',
            type: 'Business Loan',
            eligible: score >= 720,
            estimatedRate: '9.5-13.5%',
            maxAmount: country === 'India' ? '₹50L' : '$250K',
        },
    ];

    return products;
}

export function getPeerComparison(score: number, country: Country): PeerComparison {
    const { scoreMin, scoreMax } = {
        USA: { scoreMin: 300, scoreMax: 850 },
        India: { scoreMin: 300, scoreMax: 900 },
        UK: { scoreMin: 0, scoreMax: 999 },
        Canada: { scoreMin: 300, scoreMax: 900 },
        Australia: { scoreMin: 0, scoreMax: 1200 },
    }[country];

    const normalizedScore = (score - scoreMin) / (scoreMax - scoreMin);
    const percentile = Math.round(normalizedScore * 100);
    const betterThan = Math.max(0, Math.min(99, percentile));

    let category: string;
    let message: string;

    if (percentile >= 90) {
        category = 'Exceptional';
        message = 'You are in the top 10% of credit scores in ' + country;
    } else if (percentile >= 75) {
        category = 'Very Good';
        message = 'Your score is better than most applicants in ' + country;
    } else if (percentile >= 50) {
        category = 'Above Average';
        message = 'You have a solid credit profile compared to peers';
    } else if (percentile >= 25) {
        category = 'Below Average';
        message = 'There is room for improvement in your credit profile';
    } else {
        category = 'Needs Improvement';
        message = 'Focus on building your credit history for better opportunities';
    }

    return {
        percentile,
        category,
        betterThan,
        message,
    };
}
