import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, AlertCircle } from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      <section className="py-12 bg-gradient-to-br from-slate-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-amber-100 text-amber-700 border-0 mb-4">
              <Shield className="w-4 h-4 mr-1" />
              LGPD Compliant
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Política de Privacidade
            </h1>
            <p className="text-slate-600">
              Última atualização: Janeiro de 2025
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-lg mb-8">
              <CardContent className="p-6 flex items-start gap-4 bg-blue-50">
                <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-800 mb-1">Seu Direito à Privacidade</p>
                  <p className="text-sm text-slate-600">
                    Esta política descreve como coletamos, usamos e protegemos seus dados pessoais, 
                    em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">1. Dados que Coletamos</h2>
              
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.1 Dados fornecidos por você:</h3>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Nome completo e e-mail</li>
                <li>Telefone e WhatsApp</li>
                <li>Foto de perfil</li>
                <li>Cidade e estado</li>
                <li>Profissão e área de atuação</li>
                <li>Dados da empresa (nome, CNPJ, endereço, serviços)</li>
                <li>Links de redes sociais</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.2 Dados coletados automaticamente:</h3>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Endereço IP</li>
                <li>Tipo de navegador e dispositivo</li>
                <li>Páginas acessadas e tempo de permanência</li>
                <li>Data e hora de acesso</li>
                <li>Cookies e tecnologias similares</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">2. Como Usamos seus Dados</h2>
              <p className="text-slate-600 mb-4">Utilizamos seus dados para:</p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Criar e gerenciar sua conta</li>
                <li>Exibir seu negócio no catálogo</li>
                <li>Personalizar sua experiência na plataforma</li>
                <li>Enviar comunicações sobre a plataforma</li>
                <li>Processar pagamentos de assinaturas</li>
                <li>Melhorar nossos serviços</li>
                <li>Cumprir obrigações legais</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">3. Base Legal para Tratamento</h2>
              <p className="text-slate-600 mb-6">
                Tratamos seus dados com base nas seguintes hipóteses da LGPD:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li><strong>Consentimento:</strong> Para envio de newsletters e comunicações de marketing</li>
                <li><strong>Execução de contrato:</strong> Para fornecer os serviços contratados</li>
                <li><strong>Legítimo interesse:</strong> Para melhorar a plataforma e prevenir fraudes</li>
                <li><strong>Obrigação legal:</strong> Para cumprir exigências fiscais e regulatórias</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">4. Compartilhamento de Dados</h2>
              <p className="text-slate-600 mb-4">Seus dados podem ser compartilhados com:</p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li><strong>Outros membros:</strong> Dados públicos do seu perfil e negócio</li>
                <li><strong>Processadores de pagamento:</strong> Para transações financeiras</li>
                <li><strong>Serviços de hospedagem:</strong> Para armazenamento seguro</li>
                <li><strong>Autoridades legais:</strong> Quando exigido por lei</li>
              </ul>
              <p className="text-slate-600 mb-6">
                <strong>Não vendemos</strong> seus dados pessoais a terceiros para fins de marketing.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">5. Cookies</h2>
              <p className="text-slate-600 mb-6">
                Utilizamos cookies para:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Manter sua sessão ativa</li>
                <li>Lembrar suas preferências</li>
                <li>Analisar o uso da plataforma</li>
                <li>Melhorar a experiência do usuário</li>
              </ul>
              <p className="text-slate-600 mb-6">
                Você pode gerenciar cookies nas configurações do seu navegador.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">6. Seus Direitos (LGPD)</h2>
              <p className="text-slate-600 mb-4">Você tem direito a:</p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li><strong>Acesso:</strong> Saber quais dados temos sobre você</li>
                <li><strong>Correção:</strong> Corrigir dados incompletos ou incorretos</li>
                <li><strong>Exclusão:</strong> Solicitar a eliminação dos seus dados</li>
                <li><strong>Portabilidade:</strong> Receber seus dados em formato estruturado</li>
                <li><strong>Revogação:</strong> Retirar seu consentimento a qualquer momento</li>
                <li><strong>Oposição:</strong> Opor-se ao tratamento em certas situações</li>
              </ul>
              <p className="text-slate-600 mb-6">
                Para exercer esses direitos, entre em contato pelo e-mail:{" "}
                <a href="mailto:privacidade@conexaosobrenatural.com" className="text-amber-600 hover:underline">
                  privacidade@conexaosobrenatural.com
                </a>
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">7. Segurança dos Dados</h2>
              <p className="text-slate-600 mb-6">
                Implementamos medidas técnicas e organizacionais para proteger seus dados:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Criptografia de dados em trânsito (HTTPS)</li>
                <li>Armazenamento seguro em servidores protegidos</li>
                <li>Controle de acesso restrito</li>
                <li>Monitoramento de segurança</li>
                <li>Backups regulares</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">8. Retenção de Dados</h2>
              <p className="text-slate-600 mb-6">
                Mantemos seus dados enquanto sua conta estiver ativa ou pelo tempo necessário 
                para fornecer os serviços. Após o encerramento da conta, podemos reter dados 
                por até 5 anos para fins legais, fiscais ou de auditoria.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">9. Privacidade de Menores</h2>
              <p className="text-slate-600 mb-6">
                Nossa plataforma não é destinada a menores de 18 anos. Não coletamos 
                intencionalmente dados de menores. Se tomarmos conhecimento de dados 
                de menores, os excluiremos imediatamente.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">10. Alterações nesta Política</h2>
              <p className="text-slate-600 mb-6">
                Podemos atualizar esta política periodicamente. Notificaremos sobre mudanças 
                significativas por e-mail ou aviso na plataforma.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">11. Contato do Encarregado (DPO)</h2>
              <p className="text-slate-600 mb-6">
                Para questões sobre privacidade, entre em contato com nosso Encarregado de 
                Proteção de Dados:{" "}
                <a href="mailto:dpo@conexaosobrenatural.com" className="text-amber-600 hover:underline">
                  dpo@conexaosobrenatural.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}