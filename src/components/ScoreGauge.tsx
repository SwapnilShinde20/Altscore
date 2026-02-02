import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface ScoreGaugeProps {
  score: number;
  animate?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ScoreGauge({ score, animate = true, size = 'lg' }: ScoreGaugeProps) {
  const [displayScore, setDisplayScore] = useState(animate ? 300 : score);
  const [isAnimating, setIsAnimating] = useState(animate);

  // Score range: 300-900
  const minScore = 300;
  const maxScore = 900;
  const normalizedScore = (score - minScore) / (maxScore - minScore);
  const strokeDashoffset = 251.2 * (1 - normalizedScore);

  // Determine color based on score
  const getScoreColor = () => {
    if (score >= 700) return 'stroke-success';
    if (score >= 550) return 'stroke-warning';
    return 'stroke-danger';
  };

  const getScoreGradient = () => {
    if (score >= 700) return 'from-emerald to-teal';
    if (score >= 550) return 'from-amber to-warning';
    return 'from-danger to-destructive';
  };

  const getScoreLabel = () => {
    if (score >= 750) return 'Excellent';
    if (score >= 700) return 'Very Good';
    if (score >= 650) return 'Good';
    if (score >= 550) return 'Fair';
    if (score >= 450) return 'Poor';
    return 'Very Poor';
  };

  useEffect(() => {
    if (!animate) return;

    const duration = 1500;
    const startTime = Date.now();
    const startScore = 300;

    const animateScore = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentScore = Math.round(startScore + (score - startScore) * easeOutCubic);
      
      setDisplayScore(currentScore);

      if (progress < 1) {
        requestAnimationFrame(animateScore);
      } else {
        setIsAnimating(false);
      }
    };

    requestAnimationFrame(animateScore);
  }, [score, animate]);

  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64',
  };

  const textSizes = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-5xl',
  };

  return (
    <div className={cn('relative flex items-center justify-center', sizeClasses[size])}>
      {/* Background circle */}
      <svg className="absolute inset-0 -rotate-90 transform" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          strokeWidth="8"
          className="stroke-secondary"
        />
        {/* Animated score arc */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className={cn(getScoreColor(), 'transition-all duration-300')}
          style={{
            strokeDasharray: '251.2',
            strokeDashoffset: isAnimating ? 251.2 : strokeDashoffset,
            transition: isAnimating ? 'stroke-dashoffset 1.5s ease-out' : 'none',
          }}
        />
      </svg>

      {/* Score display */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <span 
          className={cn(
            'font-display font-bold bg-gradient-to-r bg-clip-text text-transparent',
            textSizes[size],
            getScoreGradient()
          )}
        >
          {displayScore}
        </span>
        <span className="text-sm font-medium text-muted-foreground mt-1">
          {getScoreLabel()}
        </span>
        <span className="text-xs text-muted-foreground/70 mt-0.5">
          out of 900
        </span>
      </div>

      {/* Glow effect for high scores */}
      {score >= 700 && (
        <div 
          className={cn(
            'absolute inset-0 rounded-full opacity-20 blur-xl',
            'bg-gradient-to-r',
            getScoreGradient()
          )}
        />
      )}
    </div>
  );
}
