import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  TrendingUp,
  CheckCircle,
  ChevronDown,
  Zap, BookOpen, Building2, GraduationCap, MessageSquare, Compass, Users, HandHeart, Quote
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
    description: "Desenvolva competências de gestão, planejamento e liderança com excelência."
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
    description: "Conexões entre membros, fóruns e oportunidades de troca de experiências."
  },
  {
    title: "PODER OPERACIONAL",
    description: "Conteúdos e conexões que ajudam a desenvolver sua empresa com responsabilidade."
  }
];

const faqs = [
  {
    question: "O que exatamente é a Aliança? É uma igreja, um curso, um grupo de networking?",
    answer: "A Aliança reúne formação profissional, recursos espirituais, catálogo de empresas e fóruns. É uma comunidade online e não substitui sua igreja local."
  },
  {
    question: "A Aliança é apenas para um tipo específico de cristão ou denominação?",
    answer: "Não! A Aliança é supradenominacional. Reunimos empreendedores cristãos de todas as denominações que compartilham valores bíblicos fundamentais e o desejo de honrar a Deus através de seus negócios."
  },
  {
    question: "Qual o valor para fazer parte? Existe algum custo?",
    answer: "Sim. Nesta fase, o plano gratuito e o Premium estão sem cobrança. Consulte a página de planos para conhecer os recursos e as condições de acesso."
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
    answer: "Você pode explorar o catálogo de negócios, cursos, Bíblia, devocionais, planos de leitura e fóruns, e contribuir com sugestões para o desenvolvimento da comunidade."
  }
];

const resources = [
 { icon: GraduationCap, title: "Instituto", text: "Cursos e conteúdos para sua gestão.", to: "/Courses", cta: "Explorar cursos" },
 { icon: Building2, title: "Empresas", text: "Conheça e divulgue negócios da comunidade.", to: "/BusinessDirectory", cta: "Ver catálogo" },
 { icon: BookOpen, title: "Vida espiritual", text: "Bíblia, devocionais e planos de leitura.", to: "/SpiritualHome", cta: "Explorar conteúdos" },
 { icon: MessageSquare, title: "Fóruns", text: "Troque experiências e aprenda com outros membros.", to: "/Forums", cta: "Conhecer fóruns" }
];
const journeys = [
 { icon: Compass, title: "Propósito no trabalho", description: "Integre sua fé às decisões e à rotina da empresa, com responsabilidade e excelência." },
 { icon: HandHeart, title: "Relacionamentos que edificam", description: "Aprenda com outras experiências, compartilhe conhecimento e construa conexões pautadas pela integridade." }
];

export default function Home() {
  const {data: articles=[], isLoading: articlesLoading}=useQuery({queryKey:['home-published-articles'],queryFn:()=>community.entities.Article.filter({is_published:true,is_approved:true},'-publish_date',4)});
  const {data: testimonials=[]}=useQuery({queryKey:['home-approved-testimonials'],queryFn:()=>community.entities.Testimonial.filter({is_approved:true},'order',6)});
  return (
    <div className="min-h-screen bg-white editorial-home">
      <PublicHeader />

      {/* Hero Section - Dark with video background effect */}
      <section className="relative overflow-hidden bg-slate-900 text-white min-h-[78vh] flex items-center site-hero">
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
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.06] mb-6">
              <span className="text-orange-500">NEGÓCIOS QUE PROSPERAM.</span>
              <br />
              REINO QUE AVANÇA.
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-10 font-light leading-relaxed">
              Uma comunidade para empreendedores cristãos que desejam unir fé, excelência profissional e propósito. 
              <span className="block mt-2">
                Explore gratuitamente os cursos, o catálogo de empresas e os conteúdos espirituais.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to={createPageUrl("Register")}>
                <Button size="lg" className="bg-orange-700 hover:bg-orange-800 text-white px-6 py-6 text-base font-semibold">
                  Criar minha conta gratuita
                </Button>
              </Link>
              <a href="#recursos" className="editorial-secondary-cta">Conhecer a comunidade</a>
            </div>

            <button 
              onClick={() => document.getElementById('section-2')?.scrollIntoView({ behavior: 'smooth' })}
              className="mx-auto flex flex-col items-center text-slate-400 hover:text-orange-500 transition-colors"
            >
              <ChevronDown className="w-8 h-8" />
            </button>
          </motion.div>
        </div>
      </section>

      <section id="recursos" className="editorial-resources py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8"><p className="editorial-kicker">Sua jornada começa aqui</p><h2 className="text-3xl md:text-4xl font-semibold text-slate-900">Explore a comunidade</h2><p className="text-slate-600 mt-3">Conheça as áreas abertas ao público antes de criar sua conta.</p></div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{resources.map(({icon:Icon,title,text,to,cta})=><Link to={to} key={to} className="editorial-resource"><div className="editorial-icon"><Icon size={26} strokeWidth={1.75}/></div><h3>{title}</h3><p>{text}</p><span>{cta}</span></Link>)}</div>
        </div>
      </section>
      {/* Section 2 - propósito */}
      <section id="section-2" className="bg-stone-100 text-slate-900 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={false}
                whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1573164574511-73c773193279?w=600&h=700&fit=crop&crop=faces"
                alt="Imagem ilustrativa de profissionais em reunião"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={false}
                whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-6 leading-tight">
                VOCÊ NÃO NASCEU
                <br />
                PARA SE DIVIDIR.
              </h2>
              
              <div className="space-y-6 text-lg mb-8">
                <p className="leading-relaxed">
                  Chega de separar o domingo da segunda-feira. A{" "}
                  <strong>Aliança Empreendedora integra sua fé à sua estratégia de gestão</strong>,
                  para que o trabalho e os negócios reflitam os valores que você pratica.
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
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`w-16 h-16 rounded-xl bg-white/10 mx-auto mb-4 flex items-center justify-center border border-white/20`}>
                  <pillar.icon className="w-10 h-10" />
                </div>
                <h3 className="text-orange-300 font-semibold text-xl mb-1">{pillar.title}</h3>
                <h4 className="text-white font-bold text-xl mb-3">{pillar.subtitle}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Como a comunidade funciona */}
      <section id="como-participar" className="bg-stone-100 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <p className="editorial-kicker">Fé, trabalho e comunidade</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">O que é a Aliança Empreendedora?</h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed">Uma comunidade de empreendedores cristãos que compartilham conhecimento, desenvolvem seus negócios e cultivam uma vida espiritual alinhada aos seus valores. Um espaço para aprender, contribuir e caminhar juntos.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { icon: BookOpen, title: "Conheça", text: "Explore os cursos, artigos, empresas, Bíblia e conteúdos espirituais, mesmo sem ter uma conta.", to: "/Courses", label: "Explorar o Instituto" },
                { icon: Building2, title: "Faça parte", text: "Crie sua conta gratuita, apresente sua empresa e aproveite os recursos disponíveis para membros.", to: "/register", label: "Criar conta gratuita" },
                { icon: MessageSquare, title: "Cresça em comunidade", text: "Compartilhe experiências, participe dos fóruns e estabeleça conexões com outros empreendedores.", to: "/Forums", label: "Conhecer os fóruns" }
              ].map(({icon: Icon, title, text, to, label}) => (
                <Link key={title} to={to} className="editorial-resource">
                  <div className="editorial-icon"><Icon size={26} strokeWidth={1.75}/></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span>{label}</span>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/About" className="editorial-text-link">Saiba mais sobre nossa missão e nossos valores</Link>
            </div>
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
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border border-stone-200 bg-white text-slate-800 h-full shadow-sm">
                  <CardContent className="p-6">
                    <div className="text-4xl font-semibold mb-4 text-orange-600">{step.number}</div>
                    <h3 className="text-xl font-bold mb-4 leading-tight">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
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
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 mb-4">
              NOSSO SISTEMA DE SUPORTE 360º
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {ecosystem.map((item, index) => (
              <motion.div
                key={item.title}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border border-slate-700 bg-slate-900 text-white h-full">
                  <CardContent className="p-6">
                    <div className="h-1 w-12 bg-orange-500 mb-6 rounded-full" />
                    <h3 className="text-xl font-bold mb-4 text-orange-300">{item.title}</h3>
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
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 mb-4">
              EXPLORE NOSSA BIBLIOTECA DE CONTEÚDO
            </h2>
            <p className="text-lg text-slate-600">
              Artigos, ferramentas e insights para fortalecer sua jornada de fé e acelerar os resultados do seu negócio.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {articles.map(article=><Link key={article.id} to={'/ArticleDetail?id='+encodeURIComponent(article.id)} className="editorial-article">
              {article.cover_image?<img src={article.cover_image} alt="" className="w-full aspect-video object-cover" loading="eager"/>:<div className="editorial-article-placeholder"><BookOpen size={40}/></div>}
              <div className="p-5"><p className="editorial-kicker">{({fe_negocios:'Fé & Negócios',gestao:'Gestão',lideranca:'Liderança',marketing:'Marketing',financas:'Finanças',proposito:'Propósito',testemunhos:'Testemunhos',outros:'Outros'})[article.category]||'Artigos e insights'}</p><h3 className="text-xl font-semibold text-slate-900 mb-3">{article.title}</h3><p className="text-slate-600 line-clamp-3 text-sm">{article.excerpt||''}</p><span className="editorial-text-link">Ler artigo</span></div>
            </Link>)}
          </div>
          {!articles.length&&<p className="text-center text-slate-600">{articlesLoading?'Carregando artigos…':'Consulte o blog para acompanhar as publicações da comunidade.'}</p>}
          <div className="text-center mt-8"><Link to="/Blog" className="editorial-primary-cta">Ver todos os artigos</Link></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold text-slate-800 mb-4">
                ESCLARECENDO A JORNADA
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={false}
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

      {/* Testimonials */}
      <section className="bg-stone-100 py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-8"><h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-3">O que falam sobre a Aliança</h2><p className="text-slate-600">Um espaço para experiências reais de quem participa da comunidade.</p></div>
          {testimonials.length?<div className="grid md:grid-cols-3 gap-5">{testimonials.map(t=><Card key={t.id} className="border border-stone-200 bg-white shadow-sm"><CardContent className="p-6"><Quote className="w-7 h-7 text-orange-700 mb-4"/><p className="text-slate-700 leading-relaxed">{t.content}</p><h3 className="text-slate-900 font-semibold mt-5">{t.author_name||'Membro da comunidade'}</h3></CardContent></Card>)}</div>:<div className="max-w-xl mx-auto text-center rounded-2xl border border-stone-200 bg-white p-8"><MessageSquare className="w-8 h-8 text-orange-700 mx-auto mb-4"/><p className="text-slate-700">Os depoimentos serão publicados conforme forem recebidos e aprovados. Sua experiência pode ajudar outros empreendedores.</p><Link to="/Contact" className="editorial-text-link">Compartilhar minha experiência</Link></div>}
        </div>
      </section>
      {/* Transformation Stories */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8"><h2 className="text-3xl md:text-4xl font-semibold text-slate-900">Histórias de transformação</h2><p className="text-slate-600 mt-3">Inspiração para construir sua própria trajetória, com fé e integridade.</p></div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">{journeys.map(({icon:Icon,title,description})=><Card key={title} className="border border-stone-200 shadow-sm"><CardContent className="p-7 text-center"><div className="editorial-icon mx-auto"><Icon size={28}/></div><h3 className="text-xl font-semibold text-slate-900 mt-4 mb-3">{title}</h3><p className="text-slate-600">{description}</p></CardContent></Card>)}</div>
          <div className="text-center mt-8"><Link to="/Contact" className="editorial-text-link">Conte sua história</Link></div>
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
              initial={false}
                whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-6 leading-tight">
                ESTE É O SEU CHAMADO.
                <br />
                <span className="text-orange-500">DÊ O PRÓXIMO PASSO.</span>
              </h2>
              
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Ao entrar na Aliança Empreendedora, você recebe:
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Acesso à comunidade e aos conteúdos disponíveis.",
                  "Conexões: conheça empresas e participe dos fóruns com sua conta.",
                  "Desenvolvimento: explore cursos, artigos e recursos espirituais."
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
                  Criar minha conta gratuita
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={false}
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