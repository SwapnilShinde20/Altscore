import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, TrendingUp, Award } from 'lucide-react';
import type { PeerComparison } from '@/lib/bankInterpretations';
import { cn } from '@/lib/utils';

interface PeerComparisonProps {
    comparison: PeerComparison;
}

export function PeerComparisonCard({ comparison }: PeerComparisonProps) {
    const getCategoryColor = (category: string) => {
        if (category === 'Exceptional') return 'bg-success/10 text-success border-success/20';
        if (category === 'Very Good') return 'bg-primary/10 text-primary border-primary/20';
        if (category === 'Above Average') return 'bg-accent/10 text-accent border-accent/20';
        if (category === 'Below Average') return 'bg-warning/10 text-warning border-warning/20';
        return 'bg-danger/10 text-danger border-danger/20';
    };

    return (
        <Card className="border shadow-md bg-gradient-to-br from-accent/5 to-transparent">
            <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-accent/10">
                        <Users className="h-5 w-5 text-accent" />
                    </div>
                    <CardTitle className="font-display">Peer Comparison</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Percentile Display */}
                <div className="relative">
                    <div className="flex items-center justify-center p-8 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                        <div className="text-center space-y-2">
                            <div className="flex items-center justify-center gap-2">
                                <Award className="h-8 w-8 text-accent" />
                                <span className="text-5xl font-bold text-accent">{comparison.percentile}</span>
                                <span className="text-2xl font-semibold text-muted-foreground">th</span>
                            </div>
                            <p className="text-sm font-medium text-muted-foreground">Percentile</p>
                        </div>
                    </div>
                </div>

                {/* Category Badge */}
                <div className="flex justify-center">
                    <Badge
                        variant="outline"
                        className={cn("text-base font-bold px-6 py-2 border-2", getCategoryColor(comparison.category))}
                    >
                        {comparison.category}
                    </Badge>
                </div>

                {/* Better Than */}
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-primary" />
                            <span className="text-sm font-medium text-muted-foreground">Better Than</span>
                        </div>
                        <span className="text-2xl font-bold text-primary">{comparison.betterThan}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                        of applicants in your region
                    </p>
                </div>

                {/* Message */}
                <div className="p-4 rounded-lg bg-secondary/50">
                    <p className="text-sm text-foreground text-center font-medium">
                        {comparison.message}
                    </p>
                </div>

                {/* Visual Percentile Bar */}
                <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>0th</span>
                        <span>50th</span>
                        <span>100th</span>
                    </div>
                    <div className="relative w-full h-3 bg-gradient-to-r from-danger via-warning via-primary to-success rounded-full overflow-hidden">
                        <div
                            className="absolute top-0 h-full w-1 bg-foreground shadow-lg"
                            style={{ left: `${comparison.percentile}%`, transform: 'translateX(-50%)' }}
                        >
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground" />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
