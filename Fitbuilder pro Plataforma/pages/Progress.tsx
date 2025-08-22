
import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { User, ProgressEntry } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

interface ProgressProps {
  user: User;
  progress: ProgressEntry[];
  onAddProgress: (weight: number) => void;
}

const Progress: React.FC<ProgressProps> = ({ user, progress, onAddProgress }) => {
  const [newWeight, setNewWeight] = useState<number | ''>(user.weight);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWeight && newWeight > 0) {
      onAddProgress(newWeight);
    }
  };

  const handleDownload = () => {
    let reportContent = `Relatório de Progresso para ${user.name}\n`;
    reportContent += `========================================\n\n`;
    reportContent += `Objetivo de Peso: ${user.targetWeight} kg\n\n`;
    progress.forEach(p => {
        reportContent += `Data: ${new Date(p.date).toLocaleDateString('pt-BR')} - Peso: ${p.weight} kg\n`;
    });

    const element = document.createElement("a");
    const file = new Blob([reportContent], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "meu_progresso_fitbuilder.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };
  
  const formattedProgress = progress.map(p => ({
    ...p,
    date: new Date(p.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' }),
    meta: user.targetWeight,
  }));

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Meu Progresso</h1>
        <p className="text-text-secondary mt-1">Acompanhe e registe a sua evolução.</p>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-4">Registar Novo Peso</h2>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
          <input
            type="number"
            step="0.1"
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value === '' ? '' : parseFloat(e.target.value))}
            className="w-full sm:w-auto bg-surface-light p-2 rounded"
            placeholder="Ex: 85.5"
          />
          <Button type="submit">Registar Peso</Button>
        </form>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Gráfico de Evolução</h2>
            <Button onClick={handleDownload} variant="secondary">Baixar Relatório</Button>
        </div>
        {progress.length > 1 ? (
          <div style={{ width: '100%', height: 400 }}>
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
          <p className="text-text-secondary text-center py-10">Registe o seu peso para começar a ver o gráfico de evolução.</p>
        )}
      </Card>
    </div>
  );
};

export default Progress;