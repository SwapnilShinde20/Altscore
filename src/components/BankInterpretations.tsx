import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, TrendingUp, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import type { BankInterpretation } from '@/lib/bankInterpretations';
import { cn } from '@/lib/utils';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface BankInterpretationsProps {
    interpretations: BankInterpretation[];
}

export function BankInterpretations({ interpretations }: BankInterpretationsProps) {
    const getRatingColor = (rating: BankInterpretation['rating']) => {
        switch (rating) {
            case 'Excellent': return 'bg-success/10 text-success border-success/20';
            case 'Good': return 'bg-primary/10 text-primary border-primary/20';
            case 'Fair': return 'bg-warning/10 text-warning border-warning/20';
            default: return 'bg-danger/10 text-danger border-danger/20';
        }
    };

    const getRatingIcon = (rating: BankInterpretation['rating']) => {
        switch (rating) {
            case 'Excellent': return <CheckCircle2 className="h-4 w-4" />;
            case 'Good': return <TrendingUp className="h-4 w-4" />;
            case 'Fair': return <Info className="h-4 w-4" />;
            default: return <AlertCircle className="h-4 w-4" />;
        }
    };

    return (
        <Card className="border shadow-md">
            <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="font-display">Bank-Specific Credit Interpretations</CardTitle>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                    See how each partner bank evaluates your credit score
                </p>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {interpretations.map((interp, index) => (
                        <AccordionItem key={interp.bankName} value={`bank-${index}`}>
                            <AccordionTrigger className="hover:no-underline">
                                <div className="flex items-center justify-between w-full pr-4">
                                    <div className="flex items-center gap-3">
                                        <Building2 className="h-5 w-5 text-muted-foreground" />
                                        <span className="font-semibold text-foreground">{interp.bankName}</span>
                                    </div>
                                    <Badge
                                        variant="outline"
                                        className={cn("font-semibold border", getRatingColor(interp.rating))}
                                    >
                                        {getRatingIcon(interp.rating)}
                                        <span className="ml-1.5">{interp.rating}</span>
                                    </Badge>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4 pt-2 pl-8">
                                    {/* Approval Probability */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="font-medium text-muted-foreground">Approval Probability</span>
                                            <span className="font-bold text-foreground">{interp.approvalProbability}%</span>
                                        </div>
                                        <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                                            <div
                                                className={cn(
                                                    "h-full rounded-full transition-all duration-500",
                                                    interp.approvalProbability >= 75 ? "bg-success" :
                                                        interp.approvalProbability >= 50 ? "bg-primary" :
                                                            interp.approvalProbability >= 25 ? "bg-warning" : "bg-danger"
                                                )}
                                                style={{ width: `${interp.approvalProbability}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Interest Rate Range */}
                                    <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-muted-foreground">Est. Interest Rate</span>
                                            <span className="text-sm font-bold text-accent">{interp.interestRateRange}</span>
                                        </div>
                                    </div>

                                    {/* Max Loan Amount */}
                                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-muted-foreground">Max Loan Amount</span>
                                            <span className="text-sm font-bold text-primary">{interp.maxLoanAmount}</span>
                                        </div>
                                    </div>

                                    {/* Eligible Products */}
                                    <div>
                                        <h5 className="text-sm font-semibold text-foreground mb-2">Eligible Products</h5>
                                        <div className="flex flex-wrap gap-2">
                                            {interp.loanEligibility.map(product => (
                                                <Badge
                                                    key={product}
                                                    variant="secondary"
                                                    className="text-xs"
                                                >
                                                    {product}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Notes */}
                                    <div className="p-3 rounded-lg bg-secondary/50">
                                        <p className="text-xs text-muted-foreground italic">
                                            <strong>Note:</strong> {interp.notes}
                                        </p>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}
