import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import { createPageUrl } from "@/utils";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function ApostleWord() {
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ['apostle-messages'],
    queryFn: async () => {
      const articles = await community.entities.Article.filter(
        { category: 'fe_negocios', is_published: true, author_type: 'admin' },
        '-publish_date',
        20
      );
      return articles;
    }
  });

  return (
    <SpiritualLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Hero */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-orange-500/10" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-6">
                Palavra do <span className="text-purple-600">Apóstolo</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Mensagens e ensinamentos diretos para sua jornada de fé e negócios. 
                Orientação espiritual para empreendedores que buscam excelência com propósito.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Messages Grid */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-slate-200 rounded mb-4 w-3/4" />
                      <div className="h-20 bg-slate-200 rounded mb-4" />
                      <div className="h-3 bg-slate-200 rounded w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-slate-500 text-lg">
                  Novas mensagens em breve. Acompanhe nossos canais.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link to={createPageUrl(`ArticleDetail?id=${message.id}`)}>
                      <Card className="group h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-purple-500/20">
                        <CardContent className="p-6">
                          {message.cover_image && (
                            <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-lg">
                              <img 
                                src={message.cover_image}
                                alt={message.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          )}
                          
                          <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors">
                            {message.title}
                          </h3>
                          
                          {message.excerpt && (
                            <p className="text-slate-600 mb-4 line-clamp-3">
                              {message.excerpt}
                            </p>
                          )}
                          
                          <div className="flex items-center justify-between text-sm text-slate-500">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {format(new Date(message.publish_date || message.created_date), 'dd MMM yyyy', { locale: ptBR })}
                            </div>
                            {message.reading_time && (
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {message.reading_time} min
                              </div>
                            )}
                          </div>

                          <div className="flex items-center text-purple-600 font-semibold mt-4 group-hover:gap-2 transition-all">
                            Ler mensagem <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 lg:p-12 text-center text-white max-w-4xl mx-auto"
            >
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Receba Orientação Espiritual
              </h2>
              <p className="text-lg mb-8 opacity-90">
                Junte-se à comunidade e receba ensinamentos direto no seu email.
              </p>
              <Link to={createPageUrl("Register")}>
                <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
                  Fazer Parte da Aliança
                </button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </SpiritualLayout>
  );
}