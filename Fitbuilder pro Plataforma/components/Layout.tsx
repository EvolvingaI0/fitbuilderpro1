
import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { User } from '../types';

const MenuIcon: React.FC<{ className?: string }> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

const CloseIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" >
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const UserAvatar: React.FC<{ user: User }> = ({ user }) => {
    return (
        <div className="flex items-center gap-3">
            {user.profilePictureUrl ? (
                <img src={user.profilePictureUrl} alt="Foto de Perfil" className="w-10 h-10 rounded-full object-cover" />
            ) : (
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-white text-lg">
                    {user.name.charAt(0)}
                </div>
            )}
            <div>
                <p className="font-semibold text-text-primary">{user.name}</p>
                <p className="text-xs text-text-secondary">{user.role === 'admin' ? 'Administrador' : 'Membro Pro'}</p>
            </div>
        </div>
    );
};

const WhatsAppIcon: React.FC<{ className?: string }> = (props) => (
  <svg {...props} fill="white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const adminLinks = [
    { to: '/', label: 'Painel Admin' },
    { to: '/gerir-utilizadores', label: 'Gerir Utilizadores' },
];

const userLinks = [
  { to: '/', label: 'Meu Painel' },
  { to: '/plano', label: 'Meu Plano' },
  { to: '/progresso', label: 'Meu Progresso' },
  { to: '/food-scanner', label: 'Analisar Refeição' },
  { to: '/como-funciona', label: 'Como Funciona'},
  { to: '/configuracoes', label: 'Configurações' },
];

const Sidebar: React.FC<{ onLogout: () => void; user: User }> = ({ onLogout, user }) => {
  const navLinks = user.role === 'admin' ? adminLinks : userLinks;
  const displayName = user.role === 'admin' ? 'Admin' : 'Pro';

  return (
    <aside className="w-64 bg-surface flex flex-col h-full border-r border-gray-200">
      <div className="p-6 text-2xl font-bold text-text-primary">
        FitBuilder <span className="text-primary">{displayName}</span>
      </div>
      <nav className="flex-1 px-4">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `block py-2.5 px-4 my-2 rounded-lg transition duration-200 text-text-secondary hover:bg-surface-light hover:text-text-primary ${
                isActive ? 'bg-primary text-white' : ''
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-200 space-y-4">
        <UserAvatar user={user} />
        <button
          onClick={onLogout}
          className="w-full text-left py-2.5 px-4 rounded-lg transition duration-200 text-text-secondary hover:bg-red-500/10 hover:text-red-500"
        >
          Sair
        </button>
      </div>
    </aside>
  );
};

const Layout: React.FC<{ onLogout: () => void; user: User }> = ({ onLogout, user }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <Sidebar onLogout={onLogout} user={user} />
      </div>

      {/* Mobile Sidebar & Overlay */}
        <div 
            className={`md:hidden fixed inset-0 z-40 transition-opacity duration-300 ease-in-out ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>
        <div className={`md:hidden fixed inset-y-0 left-0 z-50 flex transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-surface">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                >
                    <CloseIcon className="h-6 w-6 text-white" />
                </button>
            </div>
            <Sidebar onLogout={() => { setSidebarOpen(false); onLogout(); }} user={user} />
          </div>
        </div>

      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        <div className="md:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 flex justify-between items-center shadow-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
          >
            <MenuIcon className="h-6 w-6 text-text-primary" />
          </button>
          <div className="text-xl font-bold text-text-primary pr-4">
            FitBuilder <span className="text-primary">{user.role === 'admin' ? 'Admin' : 'Pro'}</span>
          </div>
        </div>
        <main className="flex-1 relative overflow-y-auto focus:outline-none p-4 md:p-8">
          <Outlet />

          <footer className="text-center text-xs text-text-secondary mt-12 pb-20 md:pb-8">
            <p>&copy; {new Date().getFullYear()} Gabriel Schulz dos Santos. Todos os direitos reservados.</p>
            <NavLink to="/termos" className="hover:text-primary underline">
              Termos e Condições
            </NavLink>
          </footer>

          <a
            href="https://wa.me/351968982354"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform"
            aria-label="Contactar via WhatsApp"
            title="Contactar via WhatsApp"
          >
            <WhatsAppIcon className="w-8 h-8" />
          </a>
        </main>
      </div>
    </div>
  );
};

export default Layout;