import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import type { FactorExplanation } from '@/lib/creditScoring';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface FactorCardProps {
  factor: FactorExplanation;
  index: number;
}

export function FactorCard({ factor, index }: FactorCardProps) {
  const getImpactIcon = () => {
    switch (factor.impact) {
      case 'positive':
        return <TrendingUp className="h-4 w-4" />;
      case 'negative':
        return <TrendingDown className="h-4 w-4" />;
      default:
        return <Minus className="h-4 w-4" />;
    }
  };

  const getImpactColor = () => {
    switch (factor.impact) {
      case 'positive':
        return 'text-success bg-success/10 border-success/20';
      case 'negative':
        return 'text-danger bg-danger/10 border-danger/20';
      default:
        return 'text-warning bg-warning/10 border-warning/20';
    }
  };

  const getProgressColor = () => {
    if (factor.value >= 70) return 'bg-success';
    if (factor.value >= 40) return 'bg-warning';
    return 'bg-danger';
  };

  const getContributionDisplay = () => {
    const sign = factor.contribution >= 0 ? '+' : '';
    return `${sign}${factor.contribution} pts`;
  };

  return (
    <div 
      className={cn(
        'group relative rounded-xl border bg-card p-4 transition-all duration-300',
        'hover:shadow-card-hover hover:-translate-y-0.5',
        'animate-slide-in-right'
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-foreground truncate">
              {factor.factor}
            </h4>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                  <Info className="h-3.5 w-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-xs">
                <p className="text-sm">{factor.description}</p>
              </TooltipContent>
            </Tooltip>
          </div>
          
          {/* Progress bar */}
          <div className="h-2 w-full bg-secondary rounded-full overflow-hidden mb-2">
            <div 
              className={cn('h-full rounded-full transition-all duration-700', getProgressColor())}
              style={{ width: `${factor.value}%` }}
            />
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2">
            {factor.description}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          {/* Impact badge */}
          <span 
            className={cn(
              'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border',
              getImpactColor()
            )}
          >
            {getImpactIcon()}
            <span className="capitalize">{factor.impact}</span>
          </span>
          
          {/* Score contribution */}
          <div className="text-right">
            <span className="text-lg font-bold text-foreground">
              {factor.value}%
            </span>
            <p className={cn(
              'text-xs font-medium',
              factor.contribution >= 0 ? 'text-success' : 'text-danger'
            )}>
              {getContributionDisplay()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
