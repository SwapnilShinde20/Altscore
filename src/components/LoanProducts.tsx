import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Home, Car, Briefcase, DollarSign, CheckCircle2, XCircle } from 'lucide-react';
import type { LoanProduct } from '@/lib/bankInterpretations';
import { cn } from '@/lib/utils';

interface LoanProductsProps {
    products: LoanProduct[];
}

export function LoanProducts({ products }: LoanProductsProps) {
    const getProductIcon = (type: LoanProduct['type']) => {
        switch (type) {
            case 'Credit Card': return CreditCard;
            case 'Home Loan': return Home;
            case 'Auto Loan': return Car;
            case 'Business Loan': return Briefcase;
            default: return DollarSign;
        }
    };

    const eligibleProducts = products.filter(p => p.eligible);
    const ineligibleProducts = products.filter(p => !p.eligible);

    return (
        <Card className="border shadow-md">
            <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-success/10">
                        <CheckCircle2 className="h-5 w-5 text-success" />
                    </div>
                    <CardTitle className="font-display">Loan Product Eligibility</CardTitle>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                    Based on your credit score, you qualify for {eligibleProducts.length} out of {products.length} products
                </p>
            </CardHeader>
            <CardContent className="space-y-3">
                {/* Eligible Products */}
                {eligibleProducts.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-success flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            Eligible Products ({eligibleProducts.length})
                        </h4>
                        {eligibleProducts.map((product, index) => {
                            const Icon = getProductIcon(product.type);
                            return (
                                <div
                                    key={product.name}
                                    className="p-4 rounded-lg border-2 border-success/20 bg-success/5 hover:bg-success/10 transition-colors animate-slide-in-right"
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-start gap-3 flex-1">
                                            <div className="p-2 rounded-lg bg-success/10 text-success">
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <div className="space-y-1 flex-1">
                                                <h5 className="font-semibold text-foreground">{product.name}</h5>
                                                <div className="flex flex-wrap gap-2 text-xs">
                                                    <Badge variant="outline" className="bg-background">
                                                        Rate: {product.estimatedRate}
                                                    </Badge>
                                                    <Badge variant="outline" className="bg-background">
                                                        Max: {product.maxAmount}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                        <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Ineligible Products */}
                {ineligibleProducts.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                            <XCircle className="h-4 w-4" />
                            Not Yet Eligible ({ineligibleProducts.length})
                        </h4>
                        {ineligibleProducts.map((product, index) => {
                            const Icon = getProductIcon(product.type);
                            return (
                                <div
                                    key={product.name}
                                    className="p-4 rounded-lg border border-border bg-secondary/30 opacity-60"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-start gap-3 flex-1">
                                            <div className="p-2 rounded-lg bg-secondary text-muted-foreground">
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <div className="space-y-1 flex-1">
                                                <h5 className="font-semibold text-muted-foreground">{product.name}</h5>
                                                <p className="text-xs text-muted-foreground">
                                                    Improve your score to unlock this product
                                                </p>
                                            </div>
                                        </div>
                                        <XCircle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
