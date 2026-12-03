import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Search, CheckCircle, XCircle, Star, Eye, Edit, Trash2 } from "lucide-react";
import { Link } from 'react-router-dom';
import { createPageUrl } from "@/utils";

export default function AdminBusinesses() {
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();

  const { data: businesses = [], isLoading } = useQuery({
    queryKey: ['admin-businesses'],
    queryFn: () => community.entities.Business.list('-created_date', 200)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => community.entities.Business.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-businesses'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => community.entities.Business.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-businesses'] });
    }
  });

  const filteredBusinesses = businesses.filter(b =>
    b.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.owner_email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggle = (business, field) => {
    updateMutation.mutate({
      id: business.id,
      data: { [field]: !business[field] }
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
          <h1 className="text-3xl font-bold text-slate-800">Gerenciar Empresas</h1>
          <p className="text-slate-600 mt-1">Aprovar, destacar e gerenciar empresas cadastradas</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to={createPageUrl('CreateBusiness')}>
            <Button className="bg-blue-500 hover:bg-blue-600">
              <Edit className="w-4 h-4 mr-2" />
              Nova Empresa
            </Button>
          </Link>
          <Badge className="bg-slate-800 text-white">
            {businesses.length} empresas
          </Badge>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar por nome, cidade ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Businesses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Empresas Cadastradas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredBusinesses.map((business) => (
              <div 
                key={business.id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-slate-50"
              >
                <img 
                  src={business.logo_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(business.name)}`}
                  alt={business.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">{business.name}</h3>
                  <p className="text-sm text-slate-600">{business.city}, {business.state}</p>
                  <p className="text-xs text-slate-500">{business.owner_email}</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={business.is_published}
                      onCheckedChange={() => handleToggle(business, 'is_published')}
                    />
                    <span className="text-sm text-slate-600">Publicado</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Switch
                      checked={business.is_verified}
                      onCheckedChange={() => handleToggle(business, 'is_verified')}
                    />
                    <span className="text-sm text-slate-600">Verificado</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Switch
                      checked={business.is_featured}
                      onCheckedChange={() => handleToggle(business, 'is_featured')}
                    />
                    <span className="text-sm text-slate-600">Destaque</span>
                  </div>

                  <Link to={createPageUrl(`EditBusiness?id=${business.id}`)}>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>

                  <Link to={createPageUrl(`BusinessDetail?id=${business.id}`)}>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>

                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => {
                      if (confirm('Deseja excluir esta empresa?')) {
                        deleteMutation.mutate(business.id);
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            ))}

            {filteredBusinesses.length === 0 && (
              <p className="text-center text-slate-500 py-8">
                Nenhuma empresa encontrada
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
    </ProtectedRoute>
  );
}