import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Mail, Phone, Calendar, Download } from "lucide-react";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function AdminLeads() {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['admin-leads'],
    queryFn: () => community.entities.EbookLead.list('-created_date', 500)
  });



  const filteredLeads = leads.filter(l =>
    l.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.user_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.ebook_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportToCSV = () => {
    const headers = ['Nome', 'Email', 'Telefone', 'E-book', 'Artigo', 'Data', 'Usuário Registrado'];
    const rows = filteredLeads.map(lead => [
      lead.user_name,
      lead.user_email,
      lead.user_phone || '-',
      lead.ebook_name,
      lead.article_title,
      format(new Date(lead.created_date), 'dd/MM/yyyy HH:mm', { locale: ptBR }),
      lead.is_registered_user ? 'Sim' : 'Não'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `leads_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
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
          <h1 className="text-3xl font-bold text-slate-800">Leads - Downloads de E-books</h1>
          <p className="text-slate-600 mt-1">Visualizar e exportar leads capturados</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-slate-800 text-white">
            {leads.length} leads
          </Badge>
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Exportar CSV
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Total de Leads</p>
            <p className="text-2xl font-bold text-slate-800">{leads.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Usuários Registrados</p>
            <p className="text-2xl font-bold text-blue-600">
              {leads.filter(l => l.is_registered_user).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Novos Leads</p>
            <p className="text-2xl font-bold text-green-600">
              {leads.filter(l => !l.is_registered_user).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Com Telefone</p>
            <p className="text-2xl font-bold text-purple-600">
              {leads.filter(l => l.user_phone).length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar por nome, email ou e-book..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <CardTitle>Leads Capturados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredLeads.map((lead) => (
              <div 
                key={lead.id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-slate-50"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-slate-800">{lead.user_name}</h3>
                    {lead.is_registered_user && (
                      <Badge className="bg-blue-100 text-blue-700">Membro</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {lead.user_email}
                    </span>
                    {lead.user_phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {lead.user_phone}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mt-1">
                    <span>📚 {lead.ebook_name}</span>
                    <span>•</span>
                    <span>Via: {lead.article_title}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(lead.created_date), 'dd MMM yyyy HH:mm', { locale: ptBR })}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {filteredLeads.length === 0 && (
              <p className="text-center text-slate-500 py-8">
                Nenhum lead encontrado
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
    </ProtectedRoute>
  );
}