
import React, { useState, useEffect, useRef } from 'react';
import { User, Goal, ActivityLevel } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

interface SettingsProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
}

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const EditIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
    </svg>
);


const Settings: React.FC<SettingsProps> = ({ user, onUpdateUser }) => {
  const [formData, setFormData] = useState<User>(user);
  const [showSuccess, setShowSuccess] = useState(false);
  const [profilePicPreview, setProfilePicPreview] = useState<string | null>(user.profilePictureUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormData(user);
    setProfilePicPreview(user.profilePictureUrl || null);
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'age' || name === 'weight' || name === 'height' || name ==='targetWeight' ? parseFloat(value) : value }));
  };
  
  const handleProfilePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setProfilePicPreview(base64String);
        setFormData(prev => ({ ...prev, profilePictureUrl: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(formData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Configurações do Perfil</h1>
        <p className="text-text-secondary mt-1">Atualize as suas informações pessoais e objetivos.</p>
      </div>
      
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              {profilePicPreview ? (
                <img src={profilePicPreview} alt="Foto de Perfil" className="w-24 h-24 rounded-full object-cover" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center font-bold text-white text-4xl">
                  {formData.name.charAt(0)}
                </div>
              )}
               <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center shadow-md hover:bg-green-600 transition"
                  title="Alterar foto de perfil"
               >
                 <EditIcon />
               </button>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{formData.name}</h2>
              <p className="text-text-secondary">{formData.email}</p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleProfilePicChange}
                className="hidden"
                accept="image/png, image/jpeg"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Nome</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-surface-light p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Email</label>
              <input type="email" name="email" value={formData.email} disabled className="w-full bg-gray-200 p-2 rounded cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Idade</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full bg-surface-light p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Altura (cm)</label>
              <input type="number" name="height" value={formData.height} onChange={handleChange} className="w-full bg-surface-light p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Peso Atual (kg)</label>
              <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full bg-surface-light p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Peso Alvo (kg)</label>
              <input type="number" name="targetWeight" value={formData.targetWeight} onChange={handleChange} className="w-full bg-surface-light p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Objetivo Principal</label>
              <select name="goal" value={formData.goal} onChange={handleChange} className="w-full bg-surface-light p-2 rounded">
                {Object.values(Goal).map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Nível de Atividade</label>
              <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} className="w-full bg-surface-light p-2 rounded">
                {Object.values(ActivityLevel).map(al => <option key={al} value={al}>{al}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end items-center gap-4">
            {showSuccess && (
                <p className="flex items-center text-secondary text-sm animate-fade-in-up">
                    <CheckIcon />
                    Perfil atualizado com sucesso!
                </p>
            )}
            <Button type="submit">Guardar Alterações</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Settings;