import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search,
  Clock,
  Eye,
  Calendar,
  TrendingUp,
  Plus
} from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";
import PageNavigation from "@/components/ui/PageNavigation";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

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
  testemunhos: "bg-rose-100 text-rose-700",
  outros: "bg-slate-100 text-slate-700"
};

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ['articles'],
    queryFn: () => community.entities.Article.filter({ is_published: true, is_approved: true }, '-publish_date'),
  });

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticle = filteredArticles.find(a => a.is_featured) || filteredArticles[0];
  const regularArticles = filteredArticles.filter(a => a.id !== featuredArticle?.id);

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge className="bg-orange-500 text-white border-0 mb-4">Blog</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Artigos e Insights
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              Conteúdos que unem fé, negócios e propósito para transformar sua jornada empreendedora
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Buscar artigos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 py-6 bg-white text-slate-800"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-slate-50 border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              className={selectedCategory === 'all' ? 'bg-orange-500' : ''}
              onClick={() => setSelectedCategory('all')}
            >
              Todos
            </Button>
            {Object.entries(categoryLabels).map(([key, label]) => (
              <Button
                key={key}
                variant={selectedCategory === key ? 'default' : 'outline'}
                className={selectedCategory === key ? 'bg-orange-500' : ''}
                onClick={() => setSelectedCategory(key)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-12 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-orange-500" />
              <h2 className="text-2xl font-bold text-slate-800">Artigo em Destaque</h2>
            </div>

            <Link to={createPageUrl(`ArticleDetail?id=${featuredArticle.id}`)}>
              <Card className="border-0 shadow-xl overflow-hidden group cursor-pointer hover:shadow-2xl transition-all">
                <div className="grid md:grid-cols-2">
                  <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
                    <img 
                      src={featuredArticle.cover_image || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop"}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <Badge className={`${categoryColors[featuredArticle.category]} w-fit mb-4`}>
                      {categoryLabels[featuredArticle.category]}
                    </Badge>
                    <h3 className="text-3xl font-bold text-slate-800 mb-4 group-hover:text-orange-600 transition-colors">
                      {featuredArticle.title}
                    </h3>
                    <p className="text-slate-600 mb-6 line-clamp-3">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <div className="flex items-center gap-2">
                        <img 
                          src={featuredArticle.author_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(featuredArticle.author_name)}&background=random`}
                          alt={featuredArticle.author_name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span>{featuredArticle.author_name}</span>
                      </div>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {featuredArticle.reading_time || 5} min
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {featuredArticle.views_count || 0}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">Todos os Artigos</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={createPageUrl(`ArticleDetail?id=${article.id}`)}>
                  <Card className="border-0 shadow-sm hover:shadow-lg transition-all group cursor-pointer h-full">
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={article.cover_image || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop"}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-6">
                      <Badge className={`${categoryColors[article.category]} mb-3`}>
                        {categoryLabels[article.category]}
                      </Badge>
                      <h3 className="font-bold text-lg text-slate-800 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{article.author_name}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {article.reading_time || 5} min
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredArticles.length === 0 && !isLoading && (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-slate-600 mb-2">Nenhum artigo encontrado</h3>
              <p className="text-slate-400">
                {searchTerm ? 'Tente buscar por outro termo' : 'Novos artigos em breve'}
              </p>
            </div>
          )}
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}