import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Zap,
  Home,
  Smartphone,
  TrendingUp,
  Briefcase,
  DollarSign,
  Sparkles,
  UserCheck,
  GraduationCap,
  User,
  Globe
} from 'lucide-react';
import type { ApplicantData, ApplicantType, Country } from '@/lib/creditScoring';
import { demoScenarios } from '@/lib/creditScoring';
import { cn } from '@/lib/utils';

interface AssessmentFormProps {
  onAssess: (data: ApplicantData) => void;
  isLoading?: boolean;
}

export function AssessmentForm({ onAssess, isLoading }: AssessmentFormProps) {
  const [formData, setFormData] = useState<ApplicantData>({
    applicantType: 'Standard',
    country: 'India',
    utilityPaymentConsistency: 0.7,
    rentPaymentConsistency: 0.7,
    mobileBillTimeliness: 0.7,
    incomeStability: 0.6,
    employmentDurationMonths: 18,
    monthlyIncome: 35000,
  });

  const handlePercentageChange = (field: keyof ApplicantData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) value = 0;
    // Constrain between 0 and 100 for input
    if (value > 100) value = 100;
    if (value < 0) value = 0;

    // Store as 0.0 - 1.0
    setFormData(prev => ({ ...prev, [field]: value / 100 }));
  };

  const handleInputChange = (field: keyof ApplicantData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = parseFloat(e.target.value) || 0;
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTypeChange = (type: ApplicantType) => {
    setFormData(prev => ({
      ...prev,
      applicantType: type,
      // Reset income/employment if switching to student to avoid confusing the score
      ...(type === 'Student' ? {
        incomeStability: 0,
        employmentDurationMonths: 0,
        monthlyIncome: 0,
      } : {
        incomeStability: 0.6,
        employmentDurationMonths: 18,
        monthlyIncome: 35000,
      })
    }));
  };

  const loadScenario = (scenario: keyof typeof demoScenarios) => {
    setFormData(demoScenarios[scenario].data);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAssess(formData);
  };

  const sliderFields = [
    {
      key: 'utilityPaymentConsistency' as const,
      label: 'Utility Payment Consistency',
      icon: Zap,
      description: 'Consistency of utility bill payments (0-100%)',
    },
    {
      key: 'rentPaymentConsistency' as const,
      label: 'Rent Payment Consistency',
      icon: Home,
      description: 'Track record of timely rent payments (0-100%)',
    },
    {
      key: 'mobileBillTimeliness' as const,
      label: 'Mobile Bill Timeliness',
      icon: Smartphone,
      description: 'Punctuality in mobile/telecom payments (0-100%)',
    },
    {
      key: 'incomeStability' as const,
      label: 'Income Stability',
      icon: TrendingUp,
      description: 'Consistency and predictability of income (0-100%)',
    },
  ];

  const isStudent = formData.applicantType === 'Student';

  return (
    <Card className="border-2 shadow-lg">
      <CardHeader className="space-y-1 pb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-accent/10">
            <UserCheck className="h-5 w-5 text-accent" />
          </div>
          <CardTitle className="font-display text-xl">Applicant Assessment</CardTitle>
        </div>
        <CardDescription>
          Enter data points to generate an explainable credit score
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Applicant Type Selector */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-muted-foreground">
              Applicant Profile Type
            </Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleTypeChange('Standard')}
                className={cn(
                  "flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all duration-200",
                  formData.applicantType === 'Standard'
                    ? "border-accent bg-accent/5 text-accent shadow-sm"
                    : "border-border bg-card text-muted-foreground hover:border-accent/40"
                )}
              >
                <User className="h-4 w-4" />
                <span className="font-semibold">Standard</span>
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('Student')}
                className={cn(
                  "flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all duration-200",
                  formData.applicantType === 'Student'
                    ? "border-accent bg-accent/5 text-accent shadow-sm"
                    : "border-border bg-card text-muted-foreground hover:border-accent/40"
                )}
              >
                <GraduationCap className="h-4 w-4" />
                <span className="font-semibold">Student</span>
              </button>
            </div>
          </div>

          {/* Country Selector */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-accent" />
              <Label className="text-sm font-medium text-muted-foreground">
                Country/Region
              </Label>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {(['USA', 'India', 'UK', 'Canada', 'Australia'] as Country[]).map((country) => (
                <button
                  key={country}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, country }))}
                  className={cn(
                    "p-2.5 rounded-lg border-2 transition-all duration-200 text-xs font-semibold",
                    formData.country === country
                      ? "border-accent bg-accent/5 text-accent shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:border-accent/40"
                  )}
                >
                  {country}
                </button>
              ))}
            </div>
          </div>

          {/* Demo Scenario Buttons */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-muted-foreground">
              Quick Load Demo Scenario
            </Label>
            <div className="flex flex-wrap gap-2">
              {Object.entries(demoScenarios).map(([key, scenario]) => (
                <Button
                  key={key}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => loadScenario(key as keyof typeof demoScenarios)}
                  className="text-xs hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Sparkles className="h-3 w-3 mr-1" />
                  {scenario.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Percentage Inputs */}
          <div className="grid gap-5 sm:grid-cols-2">
            {sliderFields
              // Hide Income Stability for Students
              .filter(field => !isStudent || field.key !== 'incomeStability')
              .map((field) => (
                <div key={field.key} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <field.icon className="h-4 w-4 text-accent" />
                    <Label htmlFor={field.key} className="font-medium">{field.label}</Label>
                  </div>
                  <div className="relative">
                    <Input
                      id={field.key}
                      type="number"
                      min="0"
                      max="100"
                      value={Math.round(formData[field.key] * 100)}
                      onChange={handlePercentageChange(field.key)}
                      className="tabular-nums pr-8"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      %
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1" title={field.description}>
                    {field.description}
                  </p>
                </div>
              ))}
          </div>

          {/* Numeric Inputs - Hidden for Students */}
          {!isStudent && (
            <div className="grid gap-4 sm:grid-cols-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-accent" />
                  <Label htmlFor="employment">Employment Duration (months)</Label>
                </div>
                <Input
                  id="employment"
                  type="number"
                  min={0}
                  max={600}
                  value={formData.employmentDurationMonths}
                  onChange={handleInputChange('employmentDurationMonths')}
                  className="tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-accent" />
                  <Label htmlFor="income">Monthly Income (₹)</Label>
                </div>
                <Input
                  id="income"
                  type="number"
                  min={0}
                  step={1000}
                  value={formData.monthlyIncome}
                  onChange={handleInputChange('monthlyIncome')}
                  className="tabular-nums"
                />
              </div>
            </div>
          )}

          {isStudent && (
            <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 text-xs text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex gap-2">
                <Sparkles className="h-3.5 w-3.5 text-accent shrink-0" />
                <p>
                  <strong>Student Mode Active:</strong> We've hidden income and employment requirements.
                  Your score will be weighed more heavily on your payment history and consistency.
                </p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            size="lg"
            className={cn(
              'w-full font-semibold text-base',
              'bg-gradient-to-r from-navy to-navy-light hover:from-navy-light hover:to-teal',
              'transition-all duration-300 shadow-lg hover:shadow-xl'
            )}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="animate-spin mr-2">⏳</span>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-2" />
                Assess Creditworthiness
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
