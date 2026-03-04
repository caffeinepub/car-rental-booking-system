import { Check } from 'lucide-react';

interface Step {
  label: string;
  icon: string;
}

const STEPS: Step[] = [
  { label: 'Customer Details', icon: '👤' },
  { label: 'License Details', icon: '🪪' },
  { label: 'Payment', icon: '💳' },
];

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between relative">
        {/* Connector line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-border z-0">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
          />
        </div>

        {STEPS.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;

          return (
            <div key={index} className="flex flex-col items-center z-10 flex-1">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                  transition-all duration-300 border-2
                  ${isCompleted
                    ? 'bg-primary border-primary text-primary-foreground shadow-gold'
                    : isActive
                    ? 'bg-card border-primary text-primary shadow-gold'
                    : 'bg-card border-border text-muted-foreground'
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span
                className={`
                  mt-2 text-xs font-medium text-center hidden sm:block
                  ${isActive ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'}
                `}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile: current step label */}
      <div className="sm:hidden text-center mt-3">
        <span className="text-primary text-sm font-medium">
          Step {currentStep + 1}: {STEPS[currentStep].label}
        </span>
      </div>
    </div>
  );
}
