import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Search, Eye, Edit, Star, Trash2, CheckCircle, XCircle, Plus } from "lucide-react";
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

export default function AdminArticles() {
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ['admin-articles'],
    queryFn: () => community.entities.Article.list('-created_date', 200)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => community.entities.Article.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-articles'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => community.entities.Article.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-articles'] });
    }
  });

  const filteredArticles = articles.filter(a =>
    a.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.author_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggle = (article, field) => {
    updateMutation.mutate({
      id: article.id,
      data: { [field]: !article[field] }
    });
  };

  if (isLoading) {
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
    <ProtectedRoute requireAdmin={true}>
      <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Gerenciar Artigos</h1>
          <p className="text-slate-600 mt-1">Publicar, aprovar e destacar artigos do blog</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-slate-800 text-white">
            {articles.length} artigos
          </Badge>
          <Link to={createPageUrl("CreateArticle")}>
            <Button className="bg-green-500 hover:bg-green-600">
              <Plus className="w-4 h-4 mr-2" />
              Novo Artigo
            </Button>
          </Link>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar por título ou autor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Pending Approval Section */}
      {articles.filter(a => a.author_type === 'member' && !a.is_approved).length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-amber-800 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Artigos Aguardando Aprovação ({articles.filter(a => a.author_type === 'member' && !a.is_approved).length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {articles.filter(a => a.author_type === 'member' && !a.is_approved).map((article) => (
                <div 
                  key={article.id}
                  className="flex items-center gap-4 p-4 bg-white border border-amber-200 rounded-lg"
                >
                  {article.cover_image && (
                    <img 
                      src={article.cover_image}
                      alt={article.title}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-800 truncate">{article.title}</h3>
                    <p className="text-sm text-slate-600">
                      {article.author_name} • {categoryLabels[article.category]}
                    </p>
                    <p className="text-xs text-slate-500">
                      {format(new Date(article.created_date), 'dd MMM yyyy', { locale: ptBR })}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      className="bg-green-500 hover:bg-green-600"
                      onClick={() => handleToggle(article, 'is_approved')}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Aprovar
                    </Button>

                    <Link to={createPageUrl(`EditArticle?id=${article.id}`)}>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>

                    <Link to={createPageUrl(`ArticleDetail?id=${article.id}`)}>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        if (confirm('Deseja excluir este artigo?')) {
                          deleteMutation.mutate(article.id);
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Articles Table */}
      <Card>
        <CardHeader>
          <CardTitle>Todos os Artigos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredArticles.map((article) => (
              <div 
                key={article.id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-slate-50"
              >
                {article.cover_image && (
                  <img 
                    src={article.cover_image}
                    alt={article.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                )}
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">{article.title}</h3>
                  <p className="text-sm text-slate-600">
                    {article.author_name} • {categoryLabels[article.category]}
                  </p>
                  <p className="text-xs text-slate-500">
                    {format(new Date(article.created_date), 'dd MMM yyyy', { locale: ptBR })}
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={article.is_published}
                      onCheckedChange={() => handleToggle(article, 'is_published')}
                    />
                    <span className="text-sm text-slate-600">Publicado</span>
                  </div>

                  {article.author_type === 'member' && (
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={article.is_approved}
                        onCheckedChange={() => handleToggle(article, 'is_approved')}
                      />
                      <span className="text-sm text-slate-600">Aprovado</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <Switch
                      checked={article.is_featured}
                      onCheckedChange={() => handleToggle(article, 'is_featured')}
                    />
                    <span className="text-sm text-slate-600">Destaque</span>
                  </div>

                  <Link to={createPageUrl(`EditArticle?id=${article.id}`)}>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>

                  <Link to={createPageUrl(`ArticleDetail?id=${article.id}`)}>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => {
                      if (confirm('Deseja excluir este artigo?')) {
                        deleteMutation.mutate(article.id);
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            ))}

            {filteredArticles.length === 0 && (
              <p className="text-center text-slate-500 py-8">
                Nenhum artigo encontrado
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
    </ProtectedRoute>
  );
}