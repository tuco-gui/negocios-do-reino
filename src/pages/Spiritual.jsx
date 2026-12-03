import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Book, BookOpen, Heart, MessagesSquare, ArrowRight } from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";
import PageNavigation from "@/components/ui/PageNavigation";
import { createPageUrl } from "@/utils";

const spiritualResources = [
  {
    title: "Devocionais Diários",
    description: "Reflexões diárias para integrar fé e negócios no seu dia a dia empreendedor.",
    icon: Heart,
    color: "from-orange-500 to-red-500",
    href: "Devotionals"
  },
  {
    title: "Bíblia Online",
    description: "Acesse a Palavra de Deus em diferentes versões e traduções.",
    icon: BookOpen,
    color: "from-blue-500 to-indigo-500",
    href: "https://www.bibliaonline.com.br/",
    external: true
  },
  {
    title: "Palavra do Apóstolo",
    description: "Mensagens e ensinamentos diretos para sua jornada de fé e negócios.",
    icon: MessagesSquare,
    color: "from-purple-500 to-pink-500",
    href: "ApostleWord"
  },
  {
    title: "Biblioteca Espiritual",
    description: "Artigos, estudos e recursos para fortalecer sua fé e propósito.",
    icon: Book,
    color: "from-teal-500 to-green-500",
    href: "SpiritualLibrary"
  }
];

export default function Spiritual() {
  return (
    <>
      <PublicHeader />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-purple-500/10" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-6">
                Recursos <span className="text-orange-500">Espirituais</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Fortaleça sua fé, aprofunde seu relacionamento com Deus e integre princípios 
                bíblicos à sua jornada empreendedora.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
              {spiritualResources.map((resource, index) => (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {resource.external ? (
                    <a href={resource.href} target="_blank" rel="noopener noreferrer">
                      <Card className="group h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/20">
                        <CardContent className="p-8">
                          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${resource.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                            <resource.icon className="w-8 h-8 text-white" />
                          </div>
                          <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-orange-600 transition-colors">
                            {resource.title}
                          </h3>
                          <p className="text-slate-600 mb-6 leading-relaxed">
                            {resource.description}
                          </p>
                          <div className="flex items-center text-orange-600 font-semibold group-hover:gap-3 transition-all">
                            Acessar <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ) : (
                    <Link to={createPageUrl(resource.href)}>
                      <Card className="group h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/20">
                        <CardContent className="p-8">
                          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${resource.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                            <resource.icon className="w-8 h-8 text-white" />
                          </div>
                          <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-orange-600 transition-colors">
                            {resource.title}
                          </h3>
                          <p className="text-slate-600 mb-6 leading-relaxed">
                            {resource.description}
                          </p>
                          <div className="flex items-center text-orange-600 font-semibold group-hover:gap-3 transition-all">
                            Explorar <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 lg:p-12 text-center text-white max-w-4xl mx-auto"
            >
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Fortaleça Sua Fé Diariamente
              </h2>
              <p className="text-lg mb-8 opacity-90">
                Receba devocionais e conteúdos espirituais direto no seu email.
              </p>
              <Link to={createPageUrl("Register")}>
                <Button size="lg" className="bg-white text-orange-600 hover:bg-slate-100">
                  Começar Agora
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
      <PublicFooter />
    </>
  );
}