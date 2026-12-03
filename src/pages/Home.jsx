import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  BookOpen, 
  Building2, 
  Heart, 
  Users, 
  Sparkles, 
  Target, 
  TrendingUp,
  CheckCircle,
  Star,
  Play,
  ChevronDown,
  Lightbulb,
  Zap
} from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";
import { createPageUrl } from "@/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const pillars = [
  {
    icon: Target,
    title: "EMPREENDER",
    subtitle: "COM PROPÓSITO.",
    description: "Construa relacionamentos, parcerias e amizades com líderes que compartilham da mesma missão que você.",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: TrendingUp,
    title: "PROSPERAR",
    subtitle: "COM VALORES.",
    description: "Acelere seu crescimento com estratégias, ferramentas e uma gestão de excelência alinhada aos seus valores.",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: Zap,
    title: "IMPACTAR",
    subtitle: "PARA A ETERNIDADE.",
    description: "Transforme a sociedade e deixe um legado através de um negócio que gera prosperidade e reflete os valores do Reino.",
    color: "from-orange-500 to-orange-600"
  }
];

const steps = [
  {
    number: "01",
    title: "ALIANÇAS ESTRATÉGICAS",
    description: "Pare de caminhar sozinho. Conecte-se a quem carrega os mesmos princípios e pode abrir portas de alto nível para você."
  },
  {
    number: "02",
    title: "GESTÃO DE ELITE",
    description: "Saia do amadorismo. Implemente ferramentas de gestão e escala que honram a Deus através da excelência."
  },
  {
    number: "03",
    title: "GOVERNO ESPIRITUAL",
    description: "Aprenda a governar sua empresa debaixo de uma atmosfera de oração e sabedoria bíblica aplicada."
  },
  {
    number: "04",
    title: "LEGADO SOBRENATURAL",
    description: "Construa riqueza que não termina na conta bancária, mas que transforma a sociedade e a eternidade."
  }
];

const ecosystem = [
  {
    title: "MENTE DO EMPREENDEDOR",
    description: "Treinamento técnico e bíblico para quem não aceita ser apenas mais um no mercado."
  },
  {
    title: "COBERTURA E PROTEÇÃO",
    description: "O ambiente de cuidado espiritual para manter seu caráter aprovado enquanto você cresce."
  },
  {
    title: "AMBIENTE DE ACELERAÇÃO",
    description: "Networking real em eventos e masterminds que geram resultados imediatos."
  },
  {
    title: "PODER OPERACIONAL",
    description: "Acesso a ferramentas e parcerias para otimizar seus processos e maximizar lucros."
  }
];

const faqs = [
  {
    question: "O que exatamente é a Aliança? É uma igreja, um curso, um grupo de networking?",
    answer: "A Aliança é um ecossistema completo para o empreendedor cristão. Pense em nós como a ponte que une todos esses aspectos. Oferecemos capacitação (Instituto), fortalecimento espiritual (Igreja), conexões de propósito (Comunidade) e ferramentas práticas (Soluções). Você não precisa mais buscar apoio em lugares separados, aqui você encontra tudo o que precisa para sua jornada de evangelização em um só lugar."
  },
  {
    question: "A Aliança é apenas para um tipo específico de cristão ou denominação?",
    answer: "Não! A Aliança é supradenominacional. Reunimos empreendedores cristãos de todas as denominações que compartilham valores bíblicos fundamentais e o desejo de honrar a Deus através de seus negócios."
  },
  {
    question: "Qual o valor para fazer parte? Existe algum custo?",
    answer: "Você pode começar gratuitamente e ter acesso ao catálogo de negócios. O plano Free permite publicar sua empresa e acessar conteúdos básicos. Para acesso completo aos cursos e recursos exclusivos, temos o plano Premium por R$ 49,90/mês."
  },
  {
    question: "Minha rotina é muito corrida. Terei tempo para participar e aproveitar a comunidade?",
    answer: "Sim! A plataforma é 100% online e você acessa quando quiser. Os cursos são em vídeo e PDF para você assistir no seu tempo. A comunidade funciona de forma assíncrona, sem obrigações de horários fixos."
  },
  {
    question: "O conteúdo é muito focado em teologia ou realmente me ajuda a gerir meu negócio?",
    answer: "Nosso conteúdo é prático e aplicável. Abordamos gestão, finanças, marketing e liderança com excelência, MAIS os princípios bíblicos que dão propósito e direção. Não é teologia abstrata, é fé integrada à prática empresarial."
  },
  {
    question: "Meu negócio não é 'cristão'. A Aliança ainda serve para mim?",
    answer: "Com certeza! Você não precisa ter um negócio religioso. A Aliança é para empreendedores CRISTÃOS em qualquer segmento - tecnologia, saúde, educação, comércio, etc. O que importa é que você quer conduzir seu negócio com valores do Reino."
  },
  {
    question: "Ouvi dizer que o ecossistema ainda está em construção. O que eu ganho ao entrar agora?",
    answer: "Você se torna pioneiro! Terá acesso antecipado aos recursos, poderá influenciar os próximos passos da plataforma e fazer parte desde o início de uma comunidade que está transformando o mercado. Além disso, já temos recursos funcionais: catálogo de negócios, cursos, devocionais e networking ativo."
  }
];

const testimonials = [
  {
    name: "Reginaldo Bomfim",
    quote: "A Aliança criou um espaço único onde posso ser transparente sobre os desafios do meu negócio sem medo de julgamento. Aqui encontrei pessoas que entendem a luta de empreender com fé, e isso gerou conexões verdadeiras que estão transformando não só minha empresa, mas toda minha jornada."
  },
  {
    name: "Luiza Mendonça",
    quote: "Ser pioneira nesse movimento é inspirador. Não estamos apenas consumindo conteúdo, estamos construindo algo maior juntos. Em poucos meses, já estabeleci parcerias estratégicas que vão impulsionar meu negócio, e sei que estamos apenas começando a transformar o mercado brasileiro."
  },
  {
    name: "Calvin Golçal",
    quote: "O que me atraiu na Aliança não foi apenas o que já existe, mas a visão do que vamos construir. Um ecossistema completo que une fé, negócios e propósito sob a luz da Palavra. Poder contribuir ativamente nessa construção me motiva todos os dias a continuar crescendo."
  }
];

const transformationStories = [
  {
    name: "SUZANA BITENCOURT",
    category: "SOLUÇÕES EM RECURSOS HUMANOS",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face",
    quote: "Quando abri minha agência de RH, tinha uma visão clara: fazer negócios de forma diferente. Mas o mercado sempre pressionava por atalhos que iam contra meus princípios cristãos.\n\nNa Aliança Sobrenatural, encontrei uma comunidade que não só valida, mas celebra meus valores. Conheci outros empreendedores enfrentando dilemas similares, e isso me deu força para manter minha integridade.\n\nHoje, minha empresa é referência em gestão humanizada e ética. Descobri que minha fé não é um obstáculo nos negócios - é meu maior diferencial competitivo."
  },
  {
    name: "LUCAS FONSECA",
    category: "SOLUÇÕES EM GESTÃO DE DADOS",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
    quote: "Por anos, construí minha empresa de análise de dados focado apenas em números e resultados. Tinha sucesso financeiro, mas sentia um vazio profundo por não conseguir viver minha fé no trabalho.\n\nAtravés da Aliança, aprendi estratégias práticas de liderança que integram princípios bíblicos à gestão moderna. Implementei mudanças na cultura da empresa, tornando-a mais humana e centrada em valores.\n\nO resultado? Minha equipe ficou mais engajada, a produtividade aumentou e os lucros cresceram. Não precisei escolher entre fé e negócios - aprendi a unir ambos com propósito e resultado."
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      {/* Hero Section - Dark with video background effect */}
      <section className="relative overflow-hidden bg-slate-900 text-white min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&h=1080&fit=crop"
            alt="Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-teal-900/90" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="text-orange-500">NEGÓCIOS QUE PROSPERAM.</span>
              <br />
              REINO QUE AVANÇA.
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-10 font-light leading-relaxed">
              O ecossistema onde a excelência do mercado encontra o poder do sobrenatural. 
              <span className="block mt-2">
                Ative seu governo, escale seu negócio e cumpra o seu chamado.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to={createPageUrl("Register")}>
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-6 text-lg font-semibold">
                  QUERO MEU LUGAR NA ALIANÇA
                </Button>
              </Link>
            </div>

            <button 
              onClick={() => document.getElementById('section-2')?.scrollIntoView({ behavior: 'smooth' })}
              className="mx-auto flex flex-col items-center text-slate-400 hover:text-orange-500 transition-colors"
            >
              <ChevronDown className="w-8 h-8 animate-bounce" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Section 2 - Orange background with founders */}
      <section id="section-2" className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1573164574511-73c773193279?w=600&h=700&fit=crop&crop=faces"
                alt="Líderes da Aliança"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                VOCÊ NÃO NASCEU
                <br />
                PARA SE DIVIDIR.
              </h2>
              
              <div className="space-y-6 text-lg mb-8">
                <p className="leading-relaxed">
                  Chega de separar o domingo da segunda-feira. A{" "}
                  <strong>Aliança Sobrenatural integra sua fé à sua estratégia de gestão</strong>, 
                  transformando lucro em ferramenta de impacto eterno.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pillars - Dark background with icons */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${pillar.color} mx-auto mb-4 flex items-center justify-center border-4 border-white/10`}>
                  <pillar.icon className="w-10 h-10" />
                </div>
                <h3 className="text-orange-500 font-bold text-xl mb-1">{pillar.title}</h3>
                <h4 className="text-white font-bold text-xl mb-3">{pillar.subtitle}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="bg-slate-100 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                POR QUE VOCÊ PRECISA DA{" "}
                <span className="text-orange-500">ALIANÇA AGORA?</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Assista ao vídeo e venha descobrir como, juntos, podemos transformar o Brasil em 
                um lugar ainda melhor para todos e para as futuras gerações!
              </p>
              <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl relative group">
                <img 
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=675&fit=crop"
                  alt="Video thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-0 bg-gradient-to-br from-orange-500 to-orange-600 text-white h-full">
                  <CardContent className="p-6">
                    <div className="text-4xl font-bold mb-4 opacity-50">{step.number}</div>
                    <h3 className="text-xl font-bold mb-4 leading-tight">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-white/90">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="bg-slate-200 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              NOSSO SISTEMA DE SUPORTE 360º
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {ecosystem.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-0 bg-gradient-to-br from-teal-900 to-slate-900 text-white h-full">
                  <CardContent className="p-6">
                    <div className="h-2 w-full bg-orange-500 mb-4 rounded-full" />
                    <h3 className="text-xl font-bold mb-4 text-orange-500">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-200">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Library Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              EXPLORE NOSSA BIBLIOTECA DE CONTEÚDO
            </h2>
            <p className="text-lg text-slate-600">
              Artigos, ferramentas e insights para fortalecer sua jornada de fé e acelerar os resultados do seu negócio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "EXCELÊNCIA TÉCNICA, TESTEMUNHO",
                category: "Mentalidade e Mindset",
                tag: "Mentalidade e Mindset",
                description: "SEU TRABALHO É SUA PREGAÇÃO: COMO A EXCELÊNCIA SE TORNA SEU MAIOR TESTEMUNHO",
                image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop"
              },
              {
                title: "AUTORIDADE PARA GOVERNAR",
                category: "Mentalidade e Mindset",
                tag: "Mentalidade e Mindset",
                description: "COMO AVANÇAR SEU PODER EM CRISTO E SUA MAIOR VANTAGEM COMPETITIVA DO SEU NEGÓCIO",
                image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=500&fit=crop"
              },
              {
                title: "\"Servo Bom e Fiel\"",
                category: "Comportamento do Empreendedor",
                tag: "Comportamento do Empreendedor",
                description: "O SEGREDO DA PROSPERIDADE BÍBLICA: POR QUE DEUS COLOCA O EMPREENDEDOR FIEL \"SOBRE O MUITO\"?...",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
              },
              {
                title: "\"Porque Deus não é Deus de desordem...\"",
                category: "Gestão e Liderança",
                tag: "Gestão e Liderança",
                description: "O MILAGRE NAS VENDAS NÃO VEIO? TALVEZ O PROBLEMA ESTEJA NA SUA AGENDA.",
                image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=500&fit=crop"
              }
            ].map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-0 shadow-lg overflow-hidden h-full group cursor-pointer hover:shadow-2xl transition-all">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img 
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <Badge className="bg-orange-500 text-white border-0 mb-3">{article.tag}</Badge>
                      <h3 className="text-white font-bold text-lg mb-2">{article.title}</h3>
                    </div>
                  </div>
                  <CardContent className="p-4 bg-slate-50">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {article.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                ESCLARECENDO A JORNADA
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <AccordionItem 
                    value={`item-${index}`}
                    className="bg-white rounded-lg border-0 shadow-sm overflow-hidden"
                  >
                    <AccordionTrigger className="px-8 py-5 hover:no-underline text-left [&[data-state=open]]:bg-orange-50">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold">{String(index + 1).padStart(2, '0')}</span>
                        </div>
                        <span className="font-semibold text-slate-800 pr-4">
                          {faq.question}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-8 pb-6 pt-2 pl-20 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Testimonials - Orange background */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              O QUE FALAM SOBRE A ALIANÇA.CO
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-0 bg-gradient-to-br from-teal-900 to-slate-900 text-white h-full">
                  <CardContent className="p-8">
                    <h4 className="text-orange-500 font-bold text-lg mb-4 uppercase">{testimonial.name}</h4>
                    <div className="mb-6">
                      <svg className="w-12 h-12 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                      </svg>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-200">
                      {testimonial.quote}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              HISTÓRIAS DE <span className="text-orange-500">TRANSFORMAÇÃO</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {transformationStories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Card className="border-0 shadow-xl overflow-hidden h-full">
                  <div className="grid md:grid-cols-5">
                    <div className="md:col-span-2 aspect-[3/4] md:aspect-auto">
                      <img 
                        src={story.image}
                        alt={story.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="md:col-span-3 bg-gradient-to-br from-orange-500 to-orange-600 text-white p-8">
                      <Badge className="bg-white/20 text-white border-0 mb-4">{story.category}</Badge>
                      <h3 className="text-2xl font-bold mb-6">{story.name}</h3>
                      <p className="text-sm leading-relaxed text-white/90 whitespace-pre-line">
                        {story.quote}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-500 italic">
              Essas histórias representam a visão real para a transformação de centenas de empreendedores. A sua pode ser a próxima! *
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA - Dark with professional image */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-teal-900 via-slate-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=1920&h=1080&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                ESTE É O SEU CHAMADO.
                <br />
                <span className="text-orange-500">DÊ O PRÓXIMO PASSO.</span>
              </h2>
              
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Ao entrar na Aliança Sobrenatural, você recebe:
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Acesso Exclusivo: Entre no movimento que está redesenhando o empreendedorismo cristão no Brasil.",
                  "Proximidade: Networking direto no WhatsApp com quem já chegou onde você quer chegar.",
                  "Bônus: Comece hoje com o guia prático para alinhar seu propósito à sua empresa."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-200">
                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link to={createPageUrl("Register")}>
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-6 text-lg font-semibold">
                  SIM, QUERO SER PARTE DA ALIANÇA
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=700&fit=crop&crop=faces"
                alt="Junte-se a nós"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}