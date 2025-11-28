import React from 'react';
import { WizardStep } from '../types';

interface StepIndicatorProps {
  currentStep: WizardStep;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  const steps = [
    { id: WizardStep.RULES, label: "Regras" },
    { id: WizardStep.PARTICIPANT, label: "Inscrição" },
    { id: WizardStep.PROJECT_INFO, label: "Projeto" },
    { id: WizardStep.DETAILS, label: "Técnico" },
    { id: WizardStep.SUBMISSION, label: "Submissão" },
  ];

  return (
    <div className="px-4 py-8 mt-4 sm:mt-16 max-w-[960px] mx-auto w-full">
      <div className="flex items-center">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          const isLast = index === steps.length - 1;

          return (
            <React.Fragment key={step.id}>
              <div className={`flex items-center relative ${isActive || isCompleted ? 'text-primary' : 'text-gray-500'}`}>
                <div 
                  className={`rounded-full h-8 w-8 flex items-center justify-center border-2 z-10 
                    ${isCompleted ? 'bg-primary border-primary text-background-dark' : 
                      isActive ? 'bg-[#1b253b] border-primary text-white' : 
                      'bg-[#1b253b] border-border-dark text-gray-500'}`}
                >
                  {isCompleted ? (
                    <span className="material-symbols-outlined !text-base">check</span>
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <div className={`absolute top-0 -ml-10 text-center mt-10 w-32 text-xs font-medium uppercase ${isActive || isCompleted ? 'text-primary' : 'text-gray-500'}`}>
                  {step.label}
                </div>
              </div>
              {!isLast && (
                <div 
                  className={`flex-auto border-t-2 transition duration-500 ease-in-out mx-2 ${isCompleted ? 'border-primary' : 'border-border-dark'}`}
                ></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};