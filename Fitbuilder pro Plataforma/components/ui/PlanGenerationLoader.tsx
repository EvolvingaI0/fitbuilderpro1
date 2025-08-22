import React, { useState, useEffect } from 'react';
import Card from './Card';

interface ProgressBarProps {
    label: string;
    icon: string;
    isActive: boolean;
    isComplete: boolean;
    duration: number; // Duration in ms
}

const ProgressBar: React.FC<ProgressBarProps> = ({ label, icon, isActive, isComplete, duration }) => {
    const progressWidth = isComplete || isActive ? '100%' : '0%';
    const transitionDuration = isActive ? `${duration}ms` : '200ms';

    return (
        <div className={`flex items-center gap-4 w-full transition-opacity duration-500 ${isComplete || isActive ? 'opacity-100' : 'opacity-50'}`}>
            <div className={`text-2xl transition-transform duration-300 ${isActive ? 'animate-pulse' : ''}`}>
                {isComplete ? '✅' : icon}
            </div>
            <div className="flex-1">
                <p className={`text-sm text-left mb-1 transition-colors duration-500 ${isActive || isComplete ? 'text-text-primary font-semibold' : 'text-text-secondary'}`}>
                    {label}
                </p>
                <div className="w-full bg-surface-light rounded-full h-2.5 overflow-hidden">
                    <div
                        className="bg-gradient-to-r from-primary-light to-primary h-2.5 rounded-full"
                        style={{
                            width: progressWidth,
                            transition: `width ${transitionDuration} cubic-bezier(0.4, 0, 0.2, 1)`,
                        }}
                    ></div>
                </div>
            </div>
        </div>
    );
};


const PlanGenerationLoader: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(-1);

    const steps = [
        { icon: '🔄', label: 'Analisando seus dados e objetivos...' },
        { icon: '⚡', label: 'Gerando plano personalizado com base no seu perfil...' },
        { icon: '✅', label: 'Finalizando recomendações exclusivas para você...' },
    ];
    
    // Calibrated durations to match ~50 second total generation time
    const stepDurations = [10000, 30000, 8000]; 

    useEffect(() => {
        const initialTimer = setTimeout(() => setCurrentStep(0), 200);
        return () => clearTimeout(initialTimer);
    }, []);

    useEffect(() => {
        if (currentStep >= 0 && currentStep < steps.length) {
            const timer = setTimeout(() => {
                setCurrentStep(c => c + 1);
            }, stepDurations[currentStep]);

            return () => clearTimeout(timer);
        }
    }, [currentStep, steps.length]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
            <Card className="text-center max-w-lg animate-fade-in-up w-full">
                <h2 className="text-2xl font-bold mb-4 text-primary">A gerar o seu plano...</h2>
                <p className="text-text-secondary mb-8">
                    A nossa IA está a criar um plano perfeitamente adaptado a si. Isto pode demorar cerca de um minuto.
                </p>
                <div className="space-y-6 flex flex-col items-center">
                    {steps.map((step, index) => (
                        <ProgressBar
                            key={index}
                            icon={step.icon}
                            label={step.label}
                            isActive={currentStep === index}
                            isComplete={currentStep > index}
                            duration={stepDurations[index]}
                        />
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default PlanGenerationLoader;
