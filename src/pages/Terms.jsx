import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, AlertCircle } from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      <section className="py-12 bg-gradient-to-br from-slate-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-amber-100 text-amber-700 border-0 mb-4">
              <FileText className="w-4 h-4 mr-1" />
              Documento Legal
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Termos de Uso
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
              <CardContent className="p-6 flex items-start gap-4 bg-amber-50">
                <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-800 mb-1">Aviso Importante</p>
                  <p className="text-sm text-slate-600">
                    A Aliança Empreendedora é uma plataforma de networking e formação.
                    Não oferecemos aconselhamento financeiro, jurídico ou contábil. 
                    Consulte sempre profissionais qualificados para decisões importantes.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">1. Aceitação dos Termos</h2>
              <p className="text-slate-600 mb-6">
                Ao acessar ou usar a plataforma Aliança Empreendedora ("Plataforma"), você concorda
                em estar vinculado a estes Termos de Uso. Se você não concordar com qualquer parte 
                destes termos, não poderá acessar a Plataforma.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">2. Descrição do Serviço</h2>
              <p className="text-slate-600 mb-6">
                A Aliança Empreendedora é uma comunidade online que oferece:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Catálogo de negócios de empreendedores cristãos</li>
                <li>Cursos e conteúdos educacionais</li>
                <li>Devocionais e conteúdo espiritual</li>
                <li>Ferramentas de networking</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">3. Cadastro e Conta</h2>
              <p className="text-slate-600 mb-4">
                Para utilizar a Plataforma, você deve:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Ter pelo menos 18 anos de idade</li>
                <li>Fornecer informações verdadeiras e atualizadas</li>
                <li>Manter a confidencialidade de sua senha</li>
                <li>Notificar-nos imediatamente sobre uso não autorizado</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">4. Uso do Catálogo de Negócios</h2>
              <p className="text-slate-600 mb-4">
                Ao cadastrar seu negócio no catálogo, você declara que:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>As informações fornecidas são verdadeiras e precisas</li>
                <li>Possui autorização para representar o negócio</li>
                <li>O negócio opera de forma legal e ética</li>
                <li>Não utilizará a plataforma para spam, golpes ou esquemas de pirâmide</li>
              </ul>
              <p className="text-slate-600 mb-6">
                Reservamo-nos o direito de remover qualquer listagem que viole nossas políticas 
                ou que receba denúncias verificadas.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">5. Conteúdo e Propriedade Intelectual</h2>
              <p className="text-slate-600 mb-6">
                Todo o conteúdo disponível na Plataforma, incluindo cursos, textos, imagens, 
                vídeos e materiais, é protegido por direitos autorais. Você não pode:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Reproduzir, distribuir ou comercializar o conteúdo</li>
                <li>Compartilhar seu acesso com terceiros</li>
                <li>Fazer download não autorizado de materiais protegidos</li>
                <li>Usar o conteúdo para fins comerciais sem autorização</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">6. Pagamentos e Assinaturas</h2>
              <p className="text-slate-600 mb-6">
                Para assinaturas Premium:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Os pagamentos são processados por plataformas seguras de terceiros</li>
                <li>A renovação é automática, salvo cancelamento prévio</li>
                <li>Você pode cancelar a qualquer momento, mantendo acesso até o fim do período</li>
                <li>Não oferecemos reembolso por períodos parciais</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">7. Isenção de Responsabilidade</h2>
              <p className="text-slate-600 mb-6">
                A Aliança Empreendedora:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Não garante resultados específicos pelo uso da plataforma</li>
                <li>Não se responsabiliza por transações entre membros</li>
                <li>Não oferece garantias sobre negócios listados no catálogo</li>
                <li>Não presta aconselhamento financeiro, jurídico ou profissional</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">8. Conduta do Usuário</h2>
              <p className="text-slate-600 mb-6">
                É proibido:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Publicar conteúdo ofensivo, discriminatório ou ilegal</li>
                <li>Assediar outros membros</li>
                <li>Fazer spam ou propaganda não autorizada</li>
                <li>Promover esquemas de pirâmide ou marketing multinível</li>
                <li>Violar a privacidade de outros usuários</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">9. Penalidades</h2>
              <p className="text-slate-600 mb-6">
                O descumprimento destes termos pode resultar em:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Advertência formal</li>
                <li>Suspensão temporária da conta</li>
                <li>Remoção de conteúdo ou listagem</li>
                <li>Banimento permanente da plataforma</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">10. Alterações nos Termos</h2>
              <p className="text-slate-600 mb-6">
                Podemos atualizar estes Termos periodicamente. Notificaremos sobre mudanças 
                significativas por e-mail ou aviso na plataforma. O uso continuado após 
                alterações constitui aceitação dos novos termos.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">11. Foro e Legislação</h2>
              <p className="text-slate-600 mb-6">
                Estes Termos são regidos pelas leis brasileiras. Qualquer disputa será 
                resolvida no foro da comarca de São Paulo/SP.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">12. Contato</h2>
              <p className="text-slate-600 mb-6">
                Para dúvidas sobre estes Termos, entre em contato pelo e-mail:{" "}
                <a href="mailto:legal@conexaosobrenatural.com" className="text-amber-600 hover:underline">
                  legal@conexaosobrenatural.com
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