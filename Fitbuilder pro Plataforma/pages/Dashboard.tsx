
import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { User, ProgressEntry } from '../types';
import Card from '../components/ui/Card';
import WaterTracker from '../components/WaterTracker';

interface DashboardProps {
  user: User;
  progress: ProgressEntry[];
  onAddWater: (amount: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, progress, onAddWater }) => {
  const calculateBMI = (weight: number, height: number) => {
    if (height === 0) return 0;
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const bmi = calculateBMI(user.weight, user.height);
  
  const formattedProgress = progress.map(p => ({
    ...p,
    date: new Date(p.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    meta: user.targetWeight,
  }));
  
  const motivationalMessages = [
      `Faltam apenas ${(user.weight - user.targetWeight).toFixed(1)}kg para a sua meta. Força!`,
      "Cada treino é um passo em direção ao seu objetivo.",
      "A consistência é a chave para o sucesso a longo prazo.",
      "Lembre-se do seu 'porquê'. Isso vai mantê-lo motivado.",
      `Faltam ${(user.waterIntake.goal - user.waterIntake.current) / 1000}L de água para hoje. Mantenha-se hidratado!`,
  ];
  const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Olá, {user.name}!</h1>
        <p className="text-text-secondary mt-1">{randomMessage}</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <Card className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                  <h3 className="font-semibold text-text-secondary">Peso Atual</h3>
                  <p className="text-3xl font-bold">{user.weight} <span className="text-lg font-normal">kg</span></p>
                </Card>
                <Card className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                  <h3 className="font-semibold text-text-secondary">Meta de Peso</h3>
                  <p className="text-3xl font-bold">{user.targetWeight} <span className="text-lg font-normal">kg</span></p>
                </Card>
                <Card className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                  <h3 className="font-semibold text-text-secondary">IMC</h3>
                  <p className="text-3xl font-bold">{bmi}</p>
                </Card>
              </div>
          </div>
          <WaterTracker 
            current={user.waterIntake.current}
            goal={user.waterIntake.goal}
            onAddWater={onAddWater}
            className="animate-fade-in-up" style={{ animationDelay: '400ms' }}
          />
      </div>


      <Card className="animate-fade-in-up" style={{ animationDelay: '500ms' }}>
        <h2 className="text-xl font-bold mb-4">Evolução do Peso</h2>
        {progress.length > 1 ? (
          <div style={{ width: '100%', height: 300 }}>
             <ResponsiveContainer>
              <LineChart data={formattedProgress} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="date" stroke="#6B7280" />
                <YAxis stroke="#6B7280" domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '0.5rem' }} 
                  labelStyle={{ color: '#1f2937' }}
                />
                <Legend />
                <Line type="monotone" dataKey="weight" name="Seu Peso (kg)" stroke="#6d28d9" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="meta" name="Sua Meta (kg)" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="text-center py-10">
            <h3 className="text-lg font-semibold text-text-primary">Comece a sua jornada!</h3>
            <p className="text-text-secondary mt-2">Vá à página 'Meu Progresso' para registar o seu peso e começar a ver a sua evolução aqui.</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;