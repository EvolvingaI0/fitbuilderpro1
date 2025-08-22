
import React from 'react';
import Card from '../components/ui/Card';

// Icon components
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const ChartPieIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>;
const SparklesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>;
const DumbbellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M4 12H2V11H4V12ZM7 14H5V10H7V14ZM19 14H17V10H19V14ZM22 12H20V11H22V12ZM16 7.5L14 12L16 16.5H12V7.5H16ZM8 7.5L10 12L8 16.5H12V7.5H8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const ChartBarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const TrophyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a2.25 2.25 0 01-2.25-2.25V9A2.25 2.25 0 017.5 6.75h9A2.25 2.25 0 0118.75 9v7.5a2.25 2.25 0 01-2.25 2.25z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 16.5V21h6v-4.5m-6 0h6m-9-4.5h12M5.25 12H3m18 0h-2.25" /></svg>;
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18h3" /></svg>;
const WhatsAppIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.056 3 11.61c0 1.76.53 3.385 1.432 4.743L3 21l4.66-1.242A8.93 8.93 0 0012 20.25z" /></svg>;


const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; tag?: string; style?: React.CSSProperties; className?: string; }> = ({ icon, title, children, tag, style, className }) => (
    <Card style={style} className={`flex flex-col sm:flex-row items-start gap-6 transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-2xl ${className}`}>
        <div className="text-primary mt-1 flex-shrink-0">{icon}</div>
        <div className="flex-1">
            <h3 className="text-xl font-bold text-text-primary flex items-center gap-3 mb-2">
                {title}
                {tag && <span className="text-xs font-semibold bg-secondary text-white px-2 py-1 rounded-full uppercase tracking-wider">{tag}</span>}
            </h3>
            <p className="text-text-secondary leading-relaxed">{children}</p>
        </div>
    </Card>
);

const features = [
  {
    icon: <UserIcon />,
    title: "Cadastro Individual de Contas",
    description: "Sua jornada, suas regras. Crie sua conta personalizada em segundos. No seu perfil exclusivo, você gerencia suas preferências, acompanha seu histórico e visualiza todas as suas conquistas em um só lugar."
  },
  {
    icon: <SparklesIcon />,
    title: "Quizz Inteligente",
    description: "Seu plano perfeito em minutos. Responda a um quizz rápido e interativo sobre seu estilo de vida, metas e preferências. Nossa IA gera instantaneamente planos de dieta e treino ultra-personalizados, otimizados para o seu sucesso."
  },
  {
    icon: <CameraIcon />,
    title: "Reconhecimento de Alimentos via Foto",
    tag: "NOVO",
    description: "Fotografe sua refeição e deixe a mágica acontecer. Nossa IA de ponta identifica os alimentos, calcula calorias e macronutrientes, e informa instantaneamente se a refeição está alinhada com sua dieta."
  },
  {
    icon: <ChartPieIcon />,
    title: "Análise Nutricional Inteligente",
    description: "Faça escolhas com confiança. Receba recomendações automáticas se um alimento é ideal para seus objetivos. Nossa análise inteligente elimina as suposições, permitindo que você tome decisões nutricionais mais assertivas."
  },
  {
    icon: <DumbbellIcon />,
    title: "Planos de Treino e Dieta Dinâmicos",
    description: "Evolua sem estagnar. Seus planos não são estáticos; eles se adaptam ao seu progresso. Conforme você avança, a plataforma ajusta dinamicamente sua dieta e treinos para garantir que você continue desafiado e motivado."
  },
  {
    icon: <ChartBarIcon />,
    title: "Gráficos e Relatórios Visuais",
    description: "Veja seu progresso ganhar vida. Acompanhe sua evolução com gráficos e relatórios claros e intuitivos. Monitore seu peso, calorias, desempenho nos treinos e alcance de objetivos com dados visuais que mantêm sua motivação em alta."
  },
  {
    icon: <TrophyIcon />,
    title: "Gamificação e Motivação",
    description: "Transforme o fitness em um jogo. Engaje-se com desafios, conquiste metas e receba recompensas que celebram seu esforço. Nosso sistema de gamificação foi projetado para manter você consistente e focado em sua jornada."
  },
  {
    icon: <WhatsAppIcon />,
    title: "Suporte Rápido via WhatsApp",
    description: "Estamos sempre com você. Tem alguma dúvida ou precisa de suporte? Com um único clique, nosso botão integrado conecta você diretamente à nossa equipe de especialistas via WhatsApp para um atendimento rápido e humano."
  },
  {
    icon: <PhoneIcon />,
    title: "Design Moderno e Intuitivo",
    description: "Experiência de uso impecável. Navegue por uma interface limpa, moderna e fácil de usar, projetada para ser totalmente responsiva. Acesse o FitBuilder Pro em qualquer dispositivo — computador, tablet ou smartphone."
  },
];


const HowItWorks: React.FC = () => {
  return (
    <div className="space-y-12 max-w-4xl mx-auto animate-fade-in-up">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            Bem-vindo ao <span className="text-primary">FitBuilder Pro</span>
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-4">A Revolução do Fitness com Inteligência Artificial</h2>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Descubra a plataforma definitiva que une tecnologia de ponta, personalização e motivação para transformar seus objetivos em realidade. Apresentamos uma solução completa, projetada para clientes e afiliados que buscam excelência e resultados.
        </p>
      </div>

      <div className="space-y-6">
        {features.map((feature, index) => (
          <FeatureCard 
            key={index} 
            icon={feature.icon} 
            title={feature.title} 
            tag={feature.tag}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {feature.description}
          </FeatureCard>
        ))}
      </div>

       <Card className="bg-gradient-to-r from-primary-dark to-primary text-center p-8 animate-fade-in-up" style={{ animationDelay: `${features.length * 100}ms` }}>
          <h2 className="text-3xl font-bold text-white mb-3">Sua Transformação Começa Agora</h2>
          <p className="text-lg text-indigo-200">
            FitBuilder Pro não é apenas um aplicativo; é seu parceiro estratégico para uma vida mais saudável e ativa. Combinamos inteligência artificial, design centrado no usuário e suporte dedicado para oferecer a mais completa ferramenta de fitness do mercado. Junte-se à revolução.
          </p>
        </Card>
    </div>
  );
};

export default HowItWorks;