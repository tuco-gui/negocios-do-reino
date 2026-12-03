import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import { createPageUrl } from "@/utils";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const categoryLabels = {
  fe_negocios: "Fé & Negócios",
  gestao: "Gestão",
  lideranca: "Liderança",
  marketing: "Marketing",
  financas: "Finanças",
  proposito: "Propósito",
  testemunhos: "Testemunhos",
  outros: "Outros"
};

const categoryColors = {
  fe_negocios: "bg-purple-100 text-purple-700",
  gestao: "bg-blue-100 text-blue-700",
  lideranca: "bg-orange-100 text-orange-700",
  marketing: "bg-pink-100 text-pink-700",
  financas: "bg-green-100 text-green-700",
  proposito: "bg-amber-100 text-amber-700",
  testemunhos: "bg-teal-100 text-teal-700",
  outros: "bg-slate-100 text-slate-700"
};

export default function SpiritualLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ['spiritual-library'],
    queryFn: async () => {
      const articles = await community.entities.Article.filter(
        { is_published: true },
        '-publish_date',
        100
      );
      return articles;
    }
  });

  const { data: devotionals = [] } = useQuery({
    queryKey: ['devotionals-library'],
    queryFn: async () => {
      const devos = await community.entities.Devotional.filter(
        { is_published: true },
        '-publish_date',
        50
      );
      return devos;
    }
  });

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SpiritualLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Hero */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-blue-500/10" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="flex justify-center mb-6">
                <BookOpen className="w-16 h-16 text-teal-600" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-6">
                Biblioteca <span className="text-teal-600">Espiritual</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                Artigos, estudos e recursos para fortalecer sua fé, desenvolver seu negócio 
                e viver seu propósito com excelência.
              </p>

              {/* Search */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Buscar artigos, estudos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-12 h-14 text-lg"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 border-b bg-white/50">
          <div className="container mx-auto px-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === 'all' 
                    ? 'bg-teal-600 text-white' 
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                Todos
              </button>
              {Object.entries(categoryLabels).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === key 
                      ? 'bg-teal-600 text-white' 
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-12 border-b bg-white/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to={createPageUrl("Devotionals")}>
                <Badge className="bg-orange-500 text-white px-6 py-2 text-base hover:bg-orange-600 cursor-pointer">
                  📖 Ver Devocionais ({devotionals.length})
                </Badge>
              </Link>
              <Link to={createPageUrl("Courses")}>
                <Badge className="bg-blue-500 text-white px-6 py-2 text-base hover:bg-blue-600 cursor-pointer">
                  🎓 Ver Cursos
                </Badge>
              </Link>
              <Link to={createPageUrl("ApostleWord")}>
                <Badge className="bg-purple-500 text-white px-6 py-2 text-base hover:bg-purple-600 cursor-pointer">
                  ✨ Palavra do Apóstolo
                </Badge>
              </Link>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4">
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-40 bg-slate-200 rounded mb-4" />
                      <div className="h-4 bg-slate-200 rounded mb-2 w-3/4" />
                      <div className="h-3 bg-slate-200 rounded w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-slate-500 text-lg">
                  Nenhum artigo encontrado. Tente outra busca.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {filteredArticles.map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link to={createPageUrl(`ArticleDetail?id=${article.id}`)}>
                      <Card className="group h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-teal-500/20">
                        <CardContent className="p-0">
                          {article.cover_image && (
                            <div className="relative h-48 overflow-hidden">
                              <img 
                                src={article.cover_image}
                                alt={article.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          )}
                          
                          <div className="p-6">
                            <Badge className={`${categoryColors[article.category]} mb-3`}>
                              {categoryLabels[article.category]}
                            </Badge>
                            
                            <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2 group-hover:text-teal-600 transition-colors">
                              {article.title}
                            </h3>
                            
                            {article.excerpt && (
                              <p className="text-slate-600 mb-4 line-clamp-2">
                                {article.excerpt}
                              </p>
                            )}
                            
                            <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {format(new Date(article.publish_date || article.created_date), 'dd MMM', { locale: ptBR })}
                              </div>
                              {article.reading_time && (
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {article.reading_time} min
                                </div>
                              )}
                            </div>

                            <div className="flex items-center text-teal-600 font-semibold group-hover:gap-2 transition-all">
                              Ler artigo <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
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
      </div>
    </SpiritualLayout>
  );
}