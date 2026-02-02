import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, CheckCircle2 } from 'lucide-react';

interface BankVisibilityProps {
    country: string;
    partnerBanks: string[];
    scoreRange: { min: number; max: number };
}

export function BankVisibility({ country, partnerBanks, scoreRange }: BankVisibilityProps) {
    return (
        <Card className="border shadow-md bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="font-display">Bank Visibility</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-muted-foreground">Score Range ({country})</span>
                        <span className="text-lg font-bold text-foreground">{scoreRange.min} - {scoreRange.max}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Your score is calculated using {country}-specific credit scoring standards
                    </p>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3">
                        Partner Financial Institutions ({partnerBanks.length})
                    </h4>
                    <p className="text-xs text-muted-foreground mb-3">
                        Your credit score is visible to the following verified partner banks in {country}:
                    </p>
                    <div className="grid gap-2">
                        {partnerBanks.map((bank, index) => (
                            <div
                                key={bank}
                                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors animate-slide-in-right"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                                <span className="text-sm font-medium text-foreground">{bank}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
                    <p className="text-xs text-muted-foreground">
                        <strong className="text-accent">Privacy Note:</strong> Your score is only shared with institutions you explicitly authorize during loan applications.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
