import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  X, 
  Crown, 
  Sparkles,
  ArrowRight,
  HelpCircle
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";
import { createPageUrl } from "@/utils";

const staticPlans = [
  {
    name: "Gratuito",
    price: "R$ 0",
    period: "para sempre",
    description: "Perfeito para começar sua jornada",
    features: [
      { text: "Catálogo de negócios (visualização)", included: true },
      { text: "Cadastrar 1 negócio", included: true },
      { text: "Perfil pessoal completo", included: true },
      { text: "Devocionais diários", included: true },
      { text: "Cursos gratuitos", included: true },
      { text: "Cursos premium", included: false },
      { text: "Selo de verificado", included: false },
      { text: "Destaque no catálogo", included: false },
      { text: "Suporte prioritário", included: false }
    ],
    cta: "Começar Grátis",
    popular: false
  },
  {
    name: "Premium",
    price: "R$ 49,90",
    period: "/mês",
    description: "Para quem quer acelerar o crescimento",
    features: [
      { text: "Catálogo de negócios completo", included: true },
      { text: "Cadastrar negócios ilimitados", included: true },
      { text: "Perfil pessoal completo", included: true },
      { text: "Devocionais diários", included: true },
      { text: "Todos os cursos (grátis + premium)", included: true },
      { text: "Selo de verificado", included: true },
      { text: "Destaque no catálogo", included: true },
      { text: "Suporte prioritário", included: true },
      { text: "Acesso antecipado a novidades", included: true }
    ],
    cta: "Assinar Premium",
    popular: true
  }
];

const faqs = [
  {
    question: "Posso cancelar a qualquer momento?",
    answer: "Sim! Você pode cancelar sua assinatura a qualquer momento, sem multas ou taxas adicionais. O acesso continua até o final do período pago."
  },
  {
    question: "Como funciona o selo de verificado?",
    answer: "Membros Premium podem solicitar a verificação do seu negócio. Nossa equipe analisa a documentação e, após aprovação, seu negócio recebe o selo de verificado no catálogo."
  },
  {
    question: "Posso testar o Premium antes de assinar?",
    answer: "Oferecemos 7 dias de teste grátis para novos membros. Você pode explorar todos os recursos Premium sem compromisso."
  },
  {
    question: "Como funciona o destaque no catálogo?",
    answer: "Negócios de membros Premium aparecem em posições privilegiadas nas buscas e na página inicial do catálogo, aumentando sua visibilidade."
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer: "Aceitamos cartão de crédito, débito, PIX e boleto bancário. O pagamento é processado de forma segura através de nossa plataforma parceira."
  },
  {
    question: "Tenho desconto no plano anual?",
    answer: "Sim! No plano anual você economiza o equivalente a 2 meses, pagando apenas R$ 497,90/ano (em vez de R$ 598,80)."
  }
];

export default function Plans() {
  const { data: dbPlans = [] } = useQuery({
    queryKey: ['public-plans'],
    queryFn: () => community.entities.Plan.filter({ show_on_plans_page: true, is_active: true }, 'order')
  });

  const plans = dbPlans.length > 0 ? dbPlans.map(plan => ({
    name: plan.name,
    price: `R$ ${plan.price.toFixed(2)}`,
    period: plan.price === 0 ? 'para sempre' : '/mês',
    description: plan.description,
    features: (plan.features || []).map(f => ({ text: f, included: true })),
    cta: plan.cta_text || 'Assinar Agora',
    popular: plan.is_featured,
    badge: plan.badge_text
  })) : staticPlans;

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-amber-100 text-amber-700 border-0 mb-6">Planos</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Escolha o plano ideal para{" "}
                <span className="text-amber-600">seu momento</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Comece gratuitamente e evolua conforme suas necessidades. 
                Todos os planos incluem acesso à comunidade e recursos essenciais.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className={`h-full border-2 ${plan.popular ? 'border-amber-400 shadow-xl' : 'border-slate-200'} relative`}>
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <Badge className="bg-amber-500 text-white border-0 px-4 py-1">
                          <Sparkles className="w-4 h-4 mr-1" />
                          Mais Popular
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-2 mb-2">
                        {plan.popular && <Crown className="w-5 h-5 text-amber-500" />}
                        <CardTitle className="text-xl">{plan.name}</CardTitle>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-slate-800">{plan.price}</span>
                        <span className="text-slate-500">{plan.period}</span>
                      </div>
                      <p className="text-slate-500">{plan.description}</p>
                    </CardHeader>

                    <CardContent className="pb-6">
                      <ul className="space-y-3">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3">
                            {feature.included ? (
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                            ) : (
                              <X className="w-5 h-5 text-slate-300 flex-shrink-0" />
                            )}
                            <span className={feature.included ? 'text-slate-700' : 'text-slate-400'}>
                              {feature.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>

                    <CardFooter>
                      <Link to={createPageUrl("Register")} className="w-full">
                        <Button 
                          className={`w-full ${plan.popular ? 'bg-amber-500 hover:bg-amber-600' : ''}`}
                          variant={plan.popular ? 'default' : 'outline'}
                          size="lg"
                        >
                          {plan.cta}
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">
                <HelpCircle className="w-4 h-4 mr-1" />
                Perguntas Frequentes
              </Badge>
              <h2 className="text-3xl font-bold text-slate-800">
                Dúvidas sobre os planos?
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-white rounded-lg border-0 shadow-sm"
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <span className="text-left font-medium text-slate-800">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 text-slate-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ainda tem dúvidas?
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Entre em contato conosco! Nossa equipe está pronta para ajudar você 
              a escolher o melhor plano para suas necessidades.
            </p>
            <Link to={createPageUrl("Contact")}>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Falar com a Equipe
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}