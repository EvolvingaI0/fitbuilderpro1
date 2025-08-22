import React, { useState, useEffect } from 'react';
import { User, Goal, ActivityLevel } from '../types';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PlanGenerationLoader from '../components/ui/PlanGenerationLoader';

// --- Icon Components ---
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const TargetIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const BedIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>;
const DumbbellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10h.01M15 10h.01M12 15a3 3 0 01-6 0h12a3 3 0 01-6 0z" /></svg>;
const AppleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;
const BrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 6l12-3" /></svg>;


// --- Quiz Structure ---
const quizSteps = [
    { title: "Perfil Pessoal", icon: <UserIcon />, fields: [
        { name: 'name', question: 'Nome completo', type: 'text', placeholder: 'Ex: João Silva' },
        { name: 'age', question: 'Idade', type: 'number', placeholder: 'Ex: 30' },
        { name: 'gender', question: 'Sexo', type: 'single-choice', options: ['Masculino', 'Feminino'] },
    ]},
    { title: "Medidas Corporais", icon: <UserIcon />, fields: [
        { name: 'height', question: 'Altura (cm)', type: 'number', placeholder: 'Ex: 180' },
        { name: 'weight', question: 'Peso atual (kg)', type: 'number', placeholder: 'Ex: 85.5' },
        { name: 'targetWeight', question: 'Peso desejado (kg)', type: 'number', placeholder: 'Ex: 78' },
    ]},
    { title: "Objetivos", icon: <TargetIcon />, fields: [
        { name: 'goal', question: 'Qual é o seu principal objetivo?', type: 'single-choice', options: ['Emagrecer', 'Ganhar massa muscular', 'Definir o corpo', 'Melhorar condicionamento', 'Melhorar saúde'] },
    ]},
    { title: "Rotina & Hábitos", icon: <BedIcon />, fields: [
        { name: 'sleepHours', question: 'Quantas horas você dorme, em média?', type: 'single-choice', options: ['Menos de 5h', '5-6h', '7-8h', 'Mais de 8h'] },
        { name: 'stressLevel', question: 'Como é seu nível de estresse?', type: 'single-choice', options: ['Baixo', 'Médio', 'Alto'] },
        { name: 'sittingHours', question: 'Quantas horas por dia você passa sentado?', type: 'single-choice', options: ['Menos de 4h', '4-8h', 'Mais de 8h'] },
        { name: 'smokingDrinking', question: 'Você fuma ou bebe com frequência?', type: 'single-choice', options: ['Sim', 'Não', 'Ocasionalmente'] },
    ]},
    { title: "Atividade Física", icon: <DumbbellIcon />, fields: [
        { name: 'activityFrequency', question: 'Você já pratica atividade física?', type: 'single-choice', options: ['Não pratico', '1-2 vezes/semana', '3-5 vezes/semana', '5+ vezes/semana'] },
        { name: 'workoutPreference', question: 'Que tipo de treino você prefere?', type: 'single-choice', options: ['Academia', 'Treino em casa', 'Corrida/Caminhada', 'Funcional/HIIT'] },
        { name: 'workoutDuration', question: 'Quanto tempo você pode dedicar por treino?', type: 'single-choice', options: ['20 min', '30 min', '45 min', '1h+'] },
    ]},
    { title: "Alimentação", icon: <AppleIcon />, fields: [
        { name: 'dietStyle', question: 'Você segue algum estilo alimentar?', type: 'single-choice', options: ['Onívoro', 'Vegetariano', 'Vegano', 'Low carb'] },
        { name: 'mealsPerDay', question: 'Quantas refeições você faz por dia?', type: 'single-choice', options: ['1-2', '3', '4', '5+'] },
        { name: 'dietaryRestrictions', question: 'Tem alguma restrição alimentar ou alergia?', type: 'text', placeholder: 'Ex: Intolerância à lactose, alergia a nozes' },
        { name: 'dislikedFoods', question: 'Quais alimentos você não gosta?', type: 'text', placeholder: 'Ex: Coentro, jiló' },
    ]},
    { title: "Saúde Geral", icon: <HeartIcon />, fields: [
        { name: 'healthIssues', question: 'Possui algum problema de saúde a ser considerado?', type: 'multi-choice', options: ['Diabetes', 'Hipertensão', 'Colesterol Alto', 'Problemas Cardíacos', 'Lesões Articulares'] },
        { name: 'medications', question: 'Faz uso de algum medicamento contínuo?', type: 'text', placeholder: '(Opcional)' },
    ]},
    { title: "Motivação", icon: <BrainIcon />, fields: [
        { name: 'motivation', question: 'O que mais motiva você a buscar essa transformação?', type: 'single-choice', options: ['Saúde', 'Estética', 'Energia', 'Autoconfiança'] },
        { name: 'mainChallenge', question: 'Qual o seu maior desafio hoje?', type: 'single-choice', options: ['Falta de tempo', 'Disciplina', 'Custo', 'Motivação'] },
    ]},
];

interface OnboardingProps {
    onOnboardingComplete: (userData: any) => void;
    isLoading: boolean;
}

const Onboarding: React.FC<OnboardingProps> = ({ onOnboardingComplete, isLoading }) => {
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState<any>({
        name: 'Utilizador Teste',
        age: 30,
        gender: 'Masculino',
        height: 180,
        weight: 95,
        targetWeight: 85,
        goal: 'Emagrecer',
        activityFrequency: '1-2 vezes/semana',
        healthIssues: [], // Initialize as an array for multi-choice
    });

    const currentStepData = quizSteps[step];
    const totalSteps = quizSteps.length;
    const progress = ((step + 1) / totalSteps) * 100;

    const handleSingleChoiceChange = (name: string, value: string | number) => {
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleMultiChoiceChange = (name: string, value: string) => {
        setFormData((prev: any) => {
            const currentSelection = prev[name] || [];
            if (currentSelection.includes(value)) {
                return { ...prev, [name]: currentSelection.filter((item: string) => item !== value) };
            } else {
                return { ...prev, [name]: [...currentSelection, value] };
            }
        });
    };
    
    const isStepComplete = () => {
        return currentStepData.fields.every(field => {
            if (field.placeholder?.includes('(opcional)') || field.name === 'medications' || field.name === 'dietaryRestrictions' || field.name === 'dislikedFoods') return true;
             if (field.type === 'multi-choice') return true; // Multi-choice can be empty
            const value = formData[field.name];
            return value !== undefined && value !== '' && value !== null;
        });
    };

    const nextStep = () => setStep(s => Math.min(s + 1, totalSteps - 1));
    const prevStep = () => setStep(s => Math.max(s - 1, 0));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onOnboardingComplete(formData);
    };

    if (isLoading) {
        return <PlanGenerationLoader />;
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-background p-4">
            <Card className="w-full max-w-3xl">
                <h1 className="text-2xl font-bold text-center mb-2">Quizz Inteligente <span className="text-primary">FitBuilder Pro</span></h1>
                <p className="text-center text-text-secondary mb-6">Responda a estas perguntas para criarmos o seu plano perfeito.</p>

                <div className="w-full bg-surface-light rounded-full h-2.5 mb-8">
                    <div className="bg-primary h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div key={step} className="animate-fade-in-up">
                        <div className="flex items-center gap-3 text-xl font-semibold text-text-primary">
                            {currentStepData.icon}
                            <h2>{currentStepData.title}</h2>
                        </div>

                        <div className="space-y-5 mt-6">
                            {currentStepData.fields.map(field => (
                                <div key={field.name}>
                                    <label className="block mb-2 font-medium text-text-primary">{field.question}</label>
                                    {field.type === 'single-choice' ? (
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                            {field.options?.map(option => (
                                                <button
                                                    type="button"
                                                    key={option}
                                                    onClick={() => handleSingleChoiceChange(field.name, option)}
                                                    className={`p-3 text-center rounded-lg border-2 transition-all ${
                                                        formData[field.name] === option
                                                            ? 'bg-primary border-primary text-white font-semibold'
                                                            : 'bg-surface-light border-gray-200 hover:border-primary'
                                                    }`}
                                                >
                                                    {option}
                                                </button>
                                            ))}
                                        </div>
                                    ) : field.type === 'multi-choice' ? (
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                            {field.options?.map(option => (
                                                <button
                                                    type="button"
                                                    key={option}
                                                    onClick={() => handleMultiChoiceChange(field.name, option)}
                                                    className={`p-3 text-center rounded-lg border-2 transition-all ${
                                                        formData[field.name]?.includes(option)
                                                            ? 'bg-primary border-primary text-white font-semibold'
                                                            : 'bg-surface-light border-gray-200 hover:border-primary'
                                                    }`}
                                                >
                                                    {option}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <input
                                            type={field.type}
                                            value={formData[field.name] || ''}
                                            onChange={(e) => handleSingleChoiceChange(field.name, e.target.value)}
                                            placeholder={field.placeholder}
                                            className="w-full bg-surface-light p-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary"
                                            required={!field.placeholder?.includes('(opcional)') && field.type !== 'multi-choice'}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 flex justify-between items-center">
                        <Button type="button" variant="secondary" onClick={prevStep} disabled={step === 0} className="disabled:opacity-50">Anterior</Button>
                        <span className="text-sm text-text-secondary">{step + 1} / {totalSteps}</span>
                        {step < totalSteps - 1 ? (
                            <Button type="button" onClick={nextStep} disabled={!isStepComplete()} className="disabled:opacity-50">Próximo</Button>
                        ) : (
                            <Button type="submit" disabled={!isStepComplete()} className="disabled:opacity-50">Gerar Meu Plano</Button>
                        )}
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default Onboarding;