
import React from 'react';
import { User } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

interface UserManagementProps {
  users: User[];
  onToggleBan: (userId: string) => void;
  onDelete: (userId: string) => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, onToggleBan, onDelete }) => {
  
  const handleDeleteClick = (userId: string, userName: string) => {
    if(window.confirm(`Atenção: Esta ação é irreversível. Deseja realmente excluir permanentemente o utilizador ${userName}?`)){
        onDelete(userId);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Gerir Utilizadores</h1>
        <p className="text-text-secondary mt-1">Modere a sua comunidade banindo ou excluindo utilizadores.</p>
      </div>
      <Card>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-surface-light">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Nome</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Email</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Estado</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Ações</th>
                    </tr>
                </thead>
                <tbody className="bg-surface divide-y divide-gray-200">
                    {users.length > 0 ? users.map((user) => (
                        <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary">{user.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{user.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                {user.isBanned ? (
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Banido</span>
                                ) : (
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Ativo</span>
                                )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                <Button onClick={() => onToggleBan(user.id)} className={`!px-3 !py-1 text-xs ${user.isBanned ? '!bg-green-600 hover:!bg-green-700' : '!bg-yellow-600 hover:!bg-yellow-700'}`}>
                                    {user.isBanned ? 'Desbanir' : 'Banir'}
                                </Button>
                                <Button onClick={() => handleDeleteClick(user.id, user.name)} className="!bg-red-600 hover:!bg-red-700 !px-3 !py-1 text-xs">
                                    Excluir
                                </Button>
                            </td>
                        </tr>
                    )) : (
                        <tr>
                           <td colSpan={4} className="text-center py-10 text-text-secondary">
                               Ainda não existem utilizadores na plataforma.
                           </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </Card>
    </div>
  );
};

export default UserManagement;