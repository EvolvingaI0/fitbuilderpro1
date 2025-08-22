
import React from 'react';
import Card from '../components/ui/Card';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up space-y-6">
      <h1 className="text-3xl font-bold">Termos e Condições - FitBuilder Pro</h1>
      
      <Card>
        <h2 className="text-xl font-bold mb-2 text-primary">1. Aceitação dos Termos</h2>
        <p className="text-text-secondary">Ao criar uma conta e utilizar a plataforma FitBuilder Pro ("Plataforma"), você concorda em cumprir e estar vinculado a estes Termos e Condições. Se você não concordar com estes termos, não deverá utilizar a Plataforma.</p>
      </Card>

      <Card>
        <h2 className="text-xl font-bold mb-2 text-primary">2. Propriedade Intelectual</h2>
        <p className="text-text-secondary">
          A Plataforma, incluindo todo o seu conteúdo, funcionalidades, design, código-fonte e marca, é de propriedade exclusiva de <strong>Gabriel Schulz dos Santos</strong>. Todos os direitos são reservados.
        </p>
        <p className="text-text-secondary mt-2">
          É estritamente proibida a revenda, redistribuição, engenharia reversa, descompilação ou qualquer outra forma de exploração comercial não autorizada da Plataforma ou de qualquer parte dela.
        </p>
      </Card>
      
      <Card>
        <h2 className="text-xl font-bold mb-2 text-primary">3. Licença de Uso</h2>
        <p className="text-text-secondary">Concedemos a você uma licença limitada, não exclusiva, intransferível e revogável para usar a Plataforma para fins pessoais e não comerciais, sujeito a estes Termos.</p>
      </Card>

      <Card>
        <h2 className="text-xl font-bold mb-2 text-primary">4. Limite de Contas</h2>
        <p className="text-text-secondary">Para garantir o uso justo e prevenir abusos, cada utilizador está limitado a criar um máximo de <strong>2 (duas) contas por dispositivo</strong>. Tentativas de contornar esta limitação podem resultar na suspensão de todas as contas associadas.</p>
      </Card>
      
      <Card>
        <h2 className="text-xl font-bold mb-2 text-primary">5. Conduta do Utilizador</h2>
        <p className="text-text-secondary">Você concorda em não usar a Plataforma para qualquer finalidade ilegal ou proibida por estes Termos. Você é o único responsável por todas as suas atividades em conexão com a Plataforma.</p>
      </Card>

      <Card>
        <h2 className="text-xl font-bold mb-2 text-primary">6. Consequências da Violação</h2>
        <p className="text-text-secondary">
          A violação de qualquer um destes Termos, especialmente as cláusulas de propriedade intelectual, resultará no cancelamento imediato da sua conta e acesso à Plataforma. Reservamo-nos o direito de tomar as medidas legais cabíveis, incluindo a busca por reparações financeiras e multas, de acordo com a legislação aplicável.
        </p>
      </Card>

      <Card>
        <h2 className="text-xl font-bold mb-2 text-primary">7. Alterações aos Termos</h2>
        <p className="text-text-secondary">Reservamo-nos o direito de modificar estes Termos a qualquer momento. Notificaremos sobre alterações significativas e o uso contínuo da Plataforma após tais alterações constituirá a sua aceitação dos novos Termos.</p>
      </Card>
    </div>
  );
};

export default Terms;