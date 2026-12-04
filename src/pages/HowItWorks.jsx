import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  UserPlus, 
  Building2, 
  BookOpen, 
  Heart,
  ArrowRight,
  CheckCircle,
  Search,
  MessageCircle,
  GraduationCap,
  Users
} from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";
import { createPageUrl } from "@/utils";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Crie sua Conta",
    description: "Cadastre-se gratuitamente e complete seu perfil pessoal com suas informações e área de atuação.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    number: "02",
    icon: Building2,
    title: "Cadastre seu Negócio",
    description: "Adicione sua empresa ao catálogo com fotos, serviços, contatos e links para redes sociais.",
    color: "bg-amber-100 text-amber-600"
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Acesse os Cursos",
    description: "Explore nossa biblioteca de cursos sobre gestão, finanças, liderança e muito mais.",
    color: "bg-green-100 text-green-600"
  },
  {
    number: "04",
    icon: Users,
    title: "Conecte-se",
    description: "Faça networking com outros empreendedores cristãos e encontre parceiros de negócio.",
    color: "bg-purple-100 text-purple-600"
  }
];

const features = [
  {
    icon: BookOpen,
    title: "Biblioteca de Cursos",
    description: "Cursos em vídeo e PDF sobre diversos temas para empreendedores",
    items: [
      "Cursos gratuitos e premium",
      "Conteúdo em vídeo e PDF",
      "Certificados de conclusão",
      "Progresso salvo automaticamente"
    ]
  },
  {
    icon: Building2,
    title: "Catálogo de Negócios",
    description: "Encontre e divulgue negócios de empreendedores cristãos",
    items: [
      "Perfil completo do seu negócio",
      "Galeria de fotos",
      "Busca por categoria e cidade",
      "Contato direto via WhatsApp"
    ]
  },
  {
    icon: Heart,
    title: "Central Espiritual",
    description: "Devocionais e conteúdos para fortalecer sua fé",
    items: [
      "Devocionais diários",
      "Conteúdos sobre fé e negócios",
      "Reflexões práticas",
      "Biblioteca de versículos"
    ]
  }
];

export default function HowItWorks() {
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
              <Badge className="bg-amber-100 text-amber-700 border-0 mb-6">Como Funciona</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Simples de começar,{" "}
                <span className="text-amber-600">poderoso</span>{" "}
                para crescer
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Em poucos passos você terá acesso a tudo que precisa para 
                desenvolver seu negócio com propósito e conexões genuínas.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4">
                        <div className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center flex-shrink-0`}>
                          <step.icon className="w-7 h-7" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-amber-500">PASSO {step.number}</span>
                          <h3 className="text-xl font-semibold text-slate-800 mt-1 mb-2">{step.title}</h3>
                          <p className="text-slate-500">{step.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Detail */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Recursos</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Tudo que você precisa em{" "}
              <span className="text-amber-600">um só lugar</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-6">
                      <feature.icon className="w-7 h-7 text-amber-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{feature.title}</h3>
                    <p className="text-slate-500 mb-6">{feature.description}</p>
                    <ul className="space-y-3">
                      {feature.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-600">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Casos de Uso</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                Como nossos membros{" "}
                <span className="text-amber-600">utilizam</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Search className="w-16 h-16 text-white/80" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    Encontrar Fornecedores
                  </h3>
                  <p className="text-slate-500">
                    Busque no catálogo por categoria, cidade ou palavra-chave para 
                    encontrar fornecedores cristãos confiáveis para seu negócio.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                  <MessageCircle className="w-16 h-16 text-white/80" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    Fazer Parcerias
                  </h3>
                  <p className="text-slate-500">
                    Conecte-se diretamente via WhatsApp com outros empreendedores 
                    para formar parcerias estratégicas.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <GraduationCap className="w-16 h-16 text-white/80" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    Aprender e Crescer
                  </h3>
                  <p className="text-slate-500">
                    Acesse cursos práticos sobre gestão, finanças, marketing e 
                    liderança com uma perspectiva cristã.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                  <Heart className="w-16 h-16 text-white/80" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    Fortalecer a Fé
                  </h3>
                  <p className="text-slate-500">
                    Inicie seu dia com devocionais que conectam princípios bíblicos 
                    com sua jornada empreendedora.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para começar?
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Crie sua conta gratuitamente e comece a explorar todos os recursos 
              da Aliança Empreendedora hoje mesmo.
            </p>
            <Link to={createPageUrl("Register")}>
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white px-8 text-lg">
                Criar Minha Conta Gratuita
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