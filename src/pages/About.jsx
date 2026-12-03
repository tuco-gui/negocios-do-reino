import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Target, 
  Users, 
  BookOpen, 
  Star,
  Quote,
  Lightbulb,
  HandHeart
} from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";

const values = [
  {
    icon: Heart,
    title: "Fé Genuína",
    description: "Baseamos tudo nos princípios bíblicos, sem sectarismo ou exclusivismo."
  },
  {
    icon: Target,
    title: "Propósito",
    description: "Negócios que geram impacto positivo e honram a Deus."
  },
  {
    icon: Users,
    title: "Comunidade",
    description: "Crescemos juntos, apoiando uns aos outros com amor e respeito."
  },
  {
    icon: Lightbulb,
    title: "Excelência",
    description: "Buscamos sempre o melhor em tudo que fazemos."
  },
  {
    icon: HandHeart,
    title: "Integridade",
    description: "Ética e transparência em todos os relacionamentos."
  },
  {
    icon: Star,
    title: "Generosidade",
    description: "Compartilhamos conhecimento e oportunidades livremente."
  }
];

const team = [
  {
    name: "Pastor João Fernandes",
    role: "Fundador & Mentor Espiritual",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
    bio: "Com mais de 20 anos de ministério pastoral e experiência em mentoria de líderes empresariais."
  },
  {
    name: "Maria Costa",
    role: "Diretora de Comunidade",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
    bio: "Especialista em construção de comunidades e networking empresarial."
  },
  {
    name: "Ricardo Oliveira",
    role: "Diretor de Conteúdo",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    bio: "Empreendedor serial e educador com foco em negócios cristãos."
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-amber-100 text-amber-700 border-0 mb-6">Sobre Nós</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Unindo{" "}
                <span className="text-amber-600">Fé e Negócios</span>
                <br />para um propósito maior
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Somos uma comunidade de empreendedores cristãos que acreditam que 
                é possível ter sucesso nos negócios sem abrir mão dos valores que nos definem.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop"
                alt="Comunidade"
                className="rounded-2xl shadow-xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-semibold text-amber-600 uppercase tracking-wider mb-2">Nossa Missão</h3>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                    Capacitar empreendedores cristãos
                  </h2>
                  <p className="text-slate-600">
                    Oferecemos uma plataforma completa de formação, networking e crescimento 
                    espiritual para que empreendedores possam desenvolver negócios prósperos 
                    e alinhados com seus valores cristãos.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-amber-600 uppercase tracking-wider mb-2">Nossa Visão</h3>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                    Transformar o mundo dos negócios
                  </h2>
                  <p className="text-slate-600">
                    Sonhamos com um mercado onde integridade, propósito e excelência 
                    sejam marcas registradas dos empreendedores cristãos, inspirando 
                    gerações futuras a empreender com fé.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Nossos Valores</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Princípios que nos{" "}
              <span className="text-amber-600">guiam</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                      <value.icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">{value.title}</h3>
                    <p className="text-slate-500">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Biblical Foundation */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-xl bg-gradient-to-br from-amber-50 to-orange-50">
              <CardContent className="p-8 md:p-12">
                <Quote className="w-12 h-12 text-amber-400 mb-6" />
                <blockquote className="text-2xl md:text-3xl font-medium text-slate-800 mb-6 leading-relaxed">
                  "E tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor 
                  e não aos homens, sabendo que recebereis do Senhor o galardão da herança; 
                  porque a Cristo, o Senhor, servis."
                </blockquote>
                <cite className="text-lg text-amber-700 font-semibold">
                  — Colossenses 3:23-24
                </cite>
                <p className="mt-6 text-slate-600">
                  Este versículo é o fundamento da nossa comunidade. Acreditamos que 
                  nosso trabalho é uma forma de adoração e que podemos honrar a Deus 
                  em cada aspecto dos nossos negócios.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Nossa Equipe</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Líderes comprometidos com sua{" "}
              <span className="text-amber-600">jornada</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-lg text-center">
                  <CardContent className="p-6">
                    <img 
                      src={member.avatar}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-lg font-semibold text-slate-800">{member.name}</h3>
                    <p className="text-amber-600 text-sm mb-3">{member.role}</p>
                    <p className="text-slate-500 text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}