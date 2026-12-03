import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Eye, Edit, Clock } from "lucide-react";
import { Link } from 'react-router-dom';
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

export default function MyArticles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
    };
    loadUser();
  }, []);

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ['my-articles', user?.email],
    queryFn: () => community.entities.Article.filter({ author_email: user?.email }, '-created_date'),
    enabled: !!user?.email
  });

  const filteredArticles = articles.filter(a =>
    a.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingArticles = articles.filter(a => !a.is_approved && a.author_type === 'member');
  const publishedArticles = articles.filter(a => a.is_published && a.is_approved);
  const draftArticles = articles.filter(a => !a.is_published && !a.is_approved);

  if (isLoading || !user) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-slate-200 rounded w-64" />
          <div className="h-40 bg-slate-200 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Meus Artigos</h1>
          <p className="text-slate-600 mt-1">Gerencie seus artigos e conteúdos</p>
        </div>
        <Link to={createPageUrl("CreateArticle")}>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="w-5 h-5 mr-2" />
            Novo Artigo
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Total</p>
            <p className="text-2xl font-bold text-slate-800">{articles.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Publicados</p>
            <p className="text-2xl font-bold text-green-600">{publishedArticles.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Aguardando Aprovação</p>
            <p className="text-2xl font-bold text-yellow-600">{pendingArticles.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Rascunhos</p>
            <p className="text-2xl font-bold text-slate-600">{draftArticles.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar artigos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Articles List */}
      <Card>
        <CardHeader>
          <CardTitle>Seus Artigos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredArticles.map((article) => (
              <div 
                key={article.id}
                className="flex items-start gap-4 p-4 border rounded-lg hover:bg-slate-50"
              >
                {article.cover_image && (
                  <img 
                    src={article.cover_image}
                    alt={article.title}
                    className="w-24 h-16 rounded-lg object-cover"
                  />
                )}
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">{article.title}</h3>
                  <p className="text-sm text-slate-600 line-clamp-1">{article.excerpt}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      {categoryLabels[article.category]}
                    </Badge>
                    {article.is_published && article.is_approved ? (
                      <Badge className="bg-green-100 text-green-700 text-xs">Publicado</Badge>
                    ) : !article.is_approved ? (
                      <Badge className="bg-yellow-100 text-yellow-700 text-xs">Aguardando Aprovação</Badge>
                    ) : (
                      <Badge className="bg-slate-100 text-slate-700 text-xs">Rascunho</Badge>
                    )}
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {format(new Date(article.created_date), 'dd/MM/yyyy', { locale: ptBR })}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {article.is_published && (
                    <Link to={createPageUrl(`ArticleDetail?id=${article.id}`)}>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                  )}
                  <Link to={createPageUrl(`EditArticle?id=${article.id}`)}>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}

            {filteredArticles.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-500">
                  {searchTerm ? 'Nenhum artigo encontrado' : 'Você ainda não criou nenhum artigo'}
                </p>
                <Link to={createPageUrl("CreateArticle")}>
                  <Button className="mt-4 bg-orange-500 hover:bg-orange-600">
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Primeiro Artigo
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-bold">i</span>
            </div>
            <div className="flex-1 text-sm text-blue-800">
              <p className="font-semibold mb-1">Processo de Aprovação</p>
              <p>Todos os artigos criados ou editados por você passarão por aprovação do administrador antes de serem publicados. Você será notificado quando seu artigo for aprovado.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}