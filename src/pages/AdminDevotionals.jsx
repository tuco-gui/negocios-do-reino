import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Search, Eye, Calendar, Edit, Trash2, Plus } from "lucide-react";
import { Link } from 'react-router-dom';
import { createPageUrl } from "@/utils";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const categoryLabels = {
  fe: "Fé",
  trabalho: "Trabalho",
  familia: "Família",
  proposito: "Propósito",
  gratidao: "Gratidão",
  perseveranca: "Perseverança",
  sabedoria: "Sabedoria",
  prosperidade: "Prosperidade"
};

export default function AdminDevotionals() {
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();

  const { data: devotionals = [], isLoading } = useQuery({
    queryKey: ['admin-devotionals'],
    queryFn: () => community.entities.Devotional.list('-publish_date', 200)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => community.entities.Devotional.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-devotionals'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => community.entities.Devotional.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-devotionals'] });
    }
  });

  const filteredDevotionals = devotionals.filter(d =>
    d.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.bible_reference?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggle = (devotional, field) => {
    updateMutation.mutate({
      id: devotional.id,
      data: { [field]: !devotional[field] }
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
          <h1 className="text-3xl font-bold text-slate-800">Gerenciar Devocionais</h1>
          <p className="text-slate-600 mt-1">Publicar e agendar devocionais diários</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to={createPageUrl('CreateDevotional')}>
            <Button className="bg-green-500 hover:bg-green-600">
              <Edit className="w-4 h-4 mr-2" />
              Novo Devocional
            </Button>
          </Link>
          <Badge className="bg-slate-800 text-white">
            {devotionals.length} devocionais
          </Badge>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar por título ou referência bíblica..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Devotionals Table */}
      <Card>
        <CardHeader>
          <CardTitle>Devocionais</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDevotionals.map((devotional) => (
              <div 
                key={devotional.id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-slate-50"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">{devotional.title}</h3>
                  <p className="text-sm text-slate-600">
                    {devotional.bible_reference} • {categoryLabels[devotional.category]}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                    <Calendar className="w-3 h-3" />
                    {format(new Date(devotional.publish_date), 'dd MMM yyyy', { locale: ptBR })}
                    {devotional.author_name && <span>• por {devotional.author_name}</span>}
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={devotional.is_published}
                      onCheckedChange={() => handleToggle(devotional, 'is_published')}
                    />
                    <span className="text-sm text-slate-600">Publicado</span>
                  </div>

                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => alert('Edição de devocionais será implementada em breve')}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>

                  <Link to={createPageUrl(`DevotionalDetail?id=${devotional.id}`)}>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>

                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => {
                      if (confirm('Deseja excluir este devocional?')) {
                        deleteMutation.mutate(devotional.id);
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            ))}

            {filteredDevotionals.length === 0 && (
              <p className="text-center text-slate-500 py-8">
                Nenhum devocional encontrado
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
    </ProtectedRoute>
  );
}