
import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

interface LoginProps {
  onLogin: (email: string, pass: string) => void;
  onRegister: (name: string, email: string, pass: string) => void;
  error?: string;
}

const Login: React.FC<LoginProps> = ({ onLogin, onRegister, error }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegistering) {
        onRegister(name, email, password);
    } else {
        onLogin(email, password);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">FitBuilder <span className="text-primary">Pro</span></h1>
          <p className="text-text-secondary">
            {isRegistering ? 'Crie a sua conta para começar' : 'Faça login para continuar sua jornada'}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-secondary">Nome</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full bg-surface-light border-gray-300 rounded-md shadow-sm p-3 focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                required
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-secondary">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full bg-surface-light border-gray-300 rounded-md shadow-sm p-3 focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-text-secondary">Senha</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full bg-surface-light border-gray-300 rounded-md shadow-sm p-3 focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          <div>
            <Button type="submit" className="w-full justify-center py-3 mt-2">
              {isRegistering ? 'Criar Conta' : 'Entrar'}
            </Button>
          </div>
        </form>
        <div className="text-center mt-6">
            <button onClick={() => setIsRegistering(!isRegistering)} className="text-sm text-primary hover:underline">
                {isRegistering ? 'Já tem uma conta? Entrar' : 'Não tem uma conta? Crie uma'}
            </button>
        </div>
      </Card>
    </div>
  );
};

export default Login;