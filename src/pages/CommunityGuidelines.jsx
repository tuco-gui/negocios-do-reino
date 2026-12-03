import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, 
  Users, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Scale
} from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";

const values = [
  {
    icon: Heart,
    title: "Amor ao Próximo",
    description: "Tratamos todos com respeito, dignidade e compaixão, independente de denominação ou background."
  },
  {
    icon: Shield,
    title: "Integridade",
    description: "Agimos com honestidade e transparência em todas as nossas interações e negócios."
  },
  {
    icon: Users,
    title: "Comunidade",
    description: "Priorizamos o bem coletivo e o crescimento mútuo acima de interesses individuais."
  },
  {
    icon: Scale,
    title: "Ética",
    description: "Conduzimos nossos negócios de forma justa, legal e moralmente correta."
  }
];

const doList = [
  "Trate todos os membros com respeito e cordialidade",
  "Compartilhe conhecimento e experiências de forma generosa",
  "Honre seus compromissos e prazos",
  "Seja transparente sobre seus serviços e preços",
  "Ajude outros membros quando puder",
  "Denuncie conteúdos ou comportamentos inadequados",
  "Mantenha suas informações atualizadas e verdadeiras",
  "Respeite a privacidade e dados de outros membros"
];

const dontList = [
  "Spam ou mensagens não solicitadas em massa",
  "Promoção de esquemas de pirâmide ou marketing multinível",
  "Golpes, fraudes ou práticas desonestas",
  "Conteúdo ofensivo, discriminatório ou de ódio",
  "Assédio ou comportamento intimidador",
  "Divulgação de informações falsas",
  "Uso de linguagem obscena ou vulgar",
  "Violação de direitos autorais ou propriedade intelectual"
];

export default function CommunityGuidelines() {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      <section className="py-12 bg-gradient-to-br from-slate-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-amber-100 text-amber-700 border-0 mb-4">
              <Users className="w-4 h-4 mr-1" />
              Cultura da Comunidade
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Política e Cultura da Comunidade
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Nossas diretrizes para construir um ambiente seguro, respeitoso e 
              edificante para todos os empreendedores cristãos.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Versículo */}
            <Card className="border-0 shadow-lg mb-12 bg-gradient-to-br from-amber-50 to-orange-50">
              <CardContent className="p-8 text-center">
                <blockquote className="text-xl md:text-2xl font-medium text-slate-800 mb-4 italic">
                  "Portanto, tudo o que vós quereis que os homens vos façam, 
                  fazei-lho também vós, porque esta é a lei e os profetas."
                </blockquote>
                <cite className="text-amber-700 font-semibold">— Mateus 7:12</cite>
              </CardContent>
            </Card>

            {/* Nossos Valores */}
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Nossos Valores Fundamentais</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {values.map((value) => (
                <Card key={value.title} className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <value.icon className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 mb-1">{value.title}</h3>
                        <p className="text-slate-600 text-sm">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Do's and Don'ts */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="border-0 shadow-lg border-l-4 border-l-green-500">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-green-700 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6" />
                    O que Esperamos de Você
                  </h3>
                  <ul className="space-y-3">
                    {doList.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-slate-600">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center gap-2">
                    <XCircle className="w-6 h-6" />
                    O que Não Toleramos
                  </h3>
                  <ul className="space-y-3">
                    {dontList.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-slate-600">
                        <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Moderação */}
            <div className="prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Moderação e Consequências</h2>
              
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Sistema de Denúncias</h3>
              <p className="text-slate-600 mb-6">
                Todos os membros podem denunciar conteúdos ou comportamentos que violem nossas 
                diretrizes. Cada denúncia é analisada por nossa equipe de moderação de forma 
                imparcial e confidencial.
              </p>

              <h3 className="text-xl font-semibold text-slate-800 mb-3">Níveis de Penalidade</h3>
              <div className="space-y-4 mb-8">
                <Card className="border-0 shadow-sm bg-yellow-50">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-yellow-200 flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-yellow-700">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">Advertência</p>
                      <p className="text-sm text-slate-600">Para infrações leves ou primeiras ocorrências</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 shadow-sm bg-orange-50">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-orange-700">2</span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">Suspensão Temporária</p>
                      <p className="text-sm text-slate-600">Para reincidências ou infrações moderadas (7-30 dias)</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-0 shadow-sm bg-red-50">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-200 flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-red-700">3</span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">Banimento Permanente</p>
                      <p className="text-sm text-slate-600">Para infrações graves ou múltiplas reincidências</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <h3 className="text-xl font-semibold text-slate-800 mb-3">Direito de Defesa</h3>
              <p className="text-slate-600 mb-6">
                Antes de qualquer penalidade significativa, o membro terá a oportunidade de 
                apresentar sua versão dos fatos. Decisões podem ser apeladas dentro de 7 dias.
              </p>

              <h3 className="text-xl font-semibold text-slate-800 mb-3">Resolução de Conflitos</h3>
              <p className="text-slate-600 mb-6">
                Incentivamos a resolução pacífica de conflitos entre membros. Se necessário, 
                nossa equipe pode mediar situações para encontrar soluções justas para todos.
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">Boas Práticas de Networking</h2>
              <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2">
                <li>Apresente-se de forma clara e profissional</li>
                <li>Seja específico sobre o que busca e o que oferece</li>
                <li>Responda mensagens em tempo hábil</li>
                <li>Cumpra o que prometer</li>
                <li>Agradeça indicações e parcerias</li>
                <li>Dê feedback construtivo quando solicitado</li>
                <li>Celebre as conquistas dos outros membros</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-800 mb-4">Nosso Compromisso</h2>
              <p className="text-slate-600 mb-6">
                Estamos comprometidos em manter um ambiente onde todos possam crescer com 
                segurança e respeito. Contamos com sua colaboração para construir uma 
                comunidade que honre a Deus e abençoe as pessoas.
              </p>

              <Card className="border-0 shadow-lg bg-slate-50">
                <CardContent className="p-6 text-center">
                  <p className="text-slate-700 mb-2">
                    <strong>Precisa reportar algo ou tem dúvidas?</strong>
                  </p>
                  <p className="text-slate-600">
                    Entre em contato:{" "}
                    <a href="mailto:comunidade@conexaosobrenatural.com" className="text-amber-600 hover:underline">
                      comunidade@conexaosobrenatural.com
                    </a>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}