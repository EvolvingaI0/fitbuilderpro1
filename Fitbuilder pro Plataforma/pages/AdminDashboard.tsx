
import React, { useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { User, Goal } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

interface AdminDashboardProps {
  users: User[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ users }) => {
  const platformUsers = users.filter(u => u.role === 'user');
  const totalUsers = platformUsers.length;
  const bannedUsersCount = platformUsers.filter(u => u.isBanned).length;

  const goalDistribution = useMemo(() => {
    const counts = platformUsers.reduce((acc, user) => {
        acc[user.goal] = (acc[user.goal] || 0) + 1;
        return acc;
    }, {} as Record<Goal, number>);

    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [platformUsers]);

  const userGrowthData = useMemo(() => {
      if (platformUsers.length < 2) return [];
      const sortedUsers = [...platformUsers].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      
      const dataByDay: { [key: string]: number } = {};
      sortedUsers.forEach(user => {
          const date = new Date(user.createdAt).toLocaleDateString('pt-BR', { year: '2-digit', month: '2-digit', day: '2-digit' });
          dataByDay[date] = (dataByDay[date] || 0) + 1;
      });

      let cumulativeUsers = 0;
      return Object.entries(dataByDay).map(([date, newUsers]) => {
          cumulativeUsers += newUsers;
          return { date, Utilizadores: cumulativeUsers };
      });
  }, [platformUsers]);

  const COLORS = ['#6d28d9', '#10b981', '#f59e0b', '#3b82f6'];

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Bem-vindo, Administrador!</h1>
        <p className="text-text-secondary mt-1">Aqui está um resumo da atividade e das métricas da plataforma.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
        <Card className="animate-fade-in-up" style={{ animationDelay: '100ms' }}><h3 className="font-semibold text-text-secondary">Utilizadores Totais</h3><p className="text-4xl font-bold text-primary">{totalUsers}</p></Card>
        <Card className="!bg-red-50 !border-red-200 animate-fade-in-up" style={{ animationDelay: '200ms' }}><h3 className="font-semibold text-red-600">Utilizadores Banidos</h3><p className="text-4xl font-bold text-red-500">{bannedUsersCount}</p></Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-3 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <h2 className="text-xl font-bold mb-4">Crescimento de Utilizadores</h2>
            {userGrowthData.length > 1 ? (
              <div style={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                      <LineChart data={userGrowthData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                          <XAxis dataKey="date" stroke="#6B7280" fontSize={12} />
                          <YAxis stroke="#6B7280" allowDecimals={false} />
                          <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '0.5rem' }} />
                          <Legend />
                          <Line type="monotone" dataKey="Utilizadores" stroke="#6d28d9" strokeWidth={2} dot={{ r: 4 }} />
                      </LineChart>
                  </ResponsiveContainer>
              </div>
            ) : (
               <div className="flex items-center justify-center h-full min-h-[300px] text-center text-text-secondary">
                  <p>Dados insuficientes para exibir o gráfico de crescimento.<br/>É necessário ter mais utilizadores para ver a tendência.</p>
               </div>
            )}
        </Card>
         <Card className="lg:col-span-2 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <h2 className="text-xl font-bold mb-4">Distribuição de Objetivos</h2>
            {goalDistribution.length > 0 ? (
                 <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie data={goalDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                {goalDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                             <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '0.5rem' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <div className="flex items-center justify-center h-full min-h-[300px] text-center text-text-secondary">
                    <p>Ainda não há dados de objetivos de utilizadores para exibir.</p>
                </div>
            )}
        </Card>
      </div>

       <div className="grid grid-cols-1">
             <Card className="animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                <h2 className="text-xl font-bold mb-4">Ações Rápidas</h2>
                <div className="flex flex-col items-start gap-4">
                   <NavLink to="/gerir-utilizadores">
                        <Button variant="secondary">Gerir Todos os Utilizadores</Button>
                   </NavLink>
                   <p className="text-sm text-text-secondary">Controle quem pode aceder à plataforma.</p>
                </div>
            </Card>
       </div>
    </div>
  );
};

export default AdminDashboard;