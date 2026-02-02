
import React, { useState } from 'react';
import {
    Activity,
    ChevronDown,
    ChevronUp,
    Cpu,
    CheckCircle2,
    Info,
    AlertCircle,
    Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AIInsight, DiagnosticStep } from '@/lib/aiAnalyst';

interface AIDiagnosticsProps {
    insight: AIInsight;
}

export function AIDiagnostics({ insight }: AIDiagnosticsProps) {
    const [isOpen, setIsOpen] = useState(false);

    const getStatusIcon = (status: DiagnosticStep['status']) => {
        switch (status) {
            case 'success': return <CheckCircle2 className="h-4 w-4 text-secondary-foreground" />;
            case 'warning': return <AlertCircle className="h-4 w-4 text-warning" />;
            case 'error': return <AlertCircle className="h-4 w-4 text-danger" />;
            default: return <Info className="h-4 w-4 text-accent" />;
        }
    };

    const getStatusColor = (status: DiagnosticStep['status']) => {
        switch (status) {
            case 'success': return 'border-secondary/30 bg-secondary/10';
            case 'warning': return 'border-warning/30 bg-warning/10';
            case 'error': return 'border-danger/30 bg-danger/10';
            default: return 'border-accent/30 bg-accent/10';
        }
    };

    return (
        <div className="space-y-4">
            {/* AI Summary Card */}
            <div className="relative overflow-hidden rounded-xl border border-accent/20 bg-gradient-to-br from-accent/5 to-transparent p-5">
                <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                        <Cpu className="h-6 w-6" />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">Neural Analyst Insight</h3>
                            <div className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />
                        </div>
                        <p className="text-foreground leading-relaxed font-medium">
                            "{insight.summary}"
                        </p>
                    </div>
                </div>
            </div>

            {/* Diagnostic Log Toggle */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between px-4 py-3 rounded-lg border border-border bg-card hover:bg-secondary/50 transition-colors group"
            >
                <div className="flex items-center gap-2.5">
                    <Activity className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
                    <span className="font-semibold text-sm">Decision Trace Diagnostics</span>
                </div>
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {/* Neural Decision Trace Timeline */}
            {isOpen && (
                <div className="space-y-0.5 pl-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    {insight.diagnosticTrace.map((step, index) => (
                        <div key={step.id} className="relative flex gap-4 pb-4 last:pb-0">
                            {/* Timeline Line */}
                            {index !== insight.diagnosticTrace.length - 1 && (
                                <div className="absolute left-[11px] top-6 w-[2px] h-[calc(100%-12px)] bg-border" />
                            )}

                            {/* Node */}
                            <div className={cn(
                                "z-10 mt-1.5 h-[24px] w-[24px] rounded-full border-2 flex items-center justify-center bg-background",
                                step.status === 'success' ? 'border-secondary text-secondary' :
                                    step.status === 'warning' ? 'border-warning text-warning' :
                                        step.status === 'error' ? 'border-danger text-danger' : 'border-accent text-accent'
                            )}>
                                <div className="h-1.5 w-1.5 rounded-full bg-current" />
                            </div>

                            {/* Content */}
                            <div className="flex-1 space-y-1 pt-1.5">
                                <div className="flex items-center justify-between">
                                    <h4 className="text-sm font-bold text-foreground">{step.label}</h4>
                                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded">
                                        <Clock className="h-3 w-3" />
                                        {step.timestamp}
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
