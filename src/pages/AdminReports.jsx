import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, CheckCircle, XCircle, Eye } from "lucide-react";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const reasonLabels = {
  spam: "Spam",
  golpe: "Golpe/Fraude",
  conteudo_ofensivo: "Conteúdo Ofensivo",
  informacao_falsa: "Informação Falsa",
  pirataria: "Pirataria",
  assedio: "Assédio",
  outro: "Outro"
};

const typeLabels = {
  user: "Usuário",
  business: "Empresa",
  course: "Curso",
  devotional: "Devocional",
  other: "Outro"
};

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  reviewing: "bg-blue-100 text-blue-700",
  resolved: "bg-green-100 text-green-700",
  dismissed: "bg-slate-100 text-slate-700"
};

export default function AdminReports() {
  const [selectedReport, setSelectedReport] = useState(null);
  const queryClient = useQueryClient();

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ['admin-reports'],
    queryFn: () => community.entities.Report.list('-created_date', 200)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => community.entities.Report.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
      setSelectedReport(null);
    }
  });

  const handleUpdateStatus = (reportId, status, actionTaken = 'none', adminNotes = '') => {
    updateMutation.mutate({
      id: reportId,
      data: {
        status,
        action_taken: actionTaken,
        admin_notes: adminNotes,
        resolved_at: status === 'resolved' || status === 'dismissed' ? new Date().toISOString() : null
      }
    });
  };

  const pendingCount = reports.filter(r => r.status === 'pending').length;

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
          <h1 className="text-3xl font-bold text-slate-800">Denúncias</h1>
          <p className="text-slate-600 mt-1">Moderar e resolver denúncias da comunidade</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-yellow-500 text-white">
            {pendingCount} pendentes
          </Badge>
          <Badge className="bg-slate-800 text-white">
            {reports.length} total
          </Badge>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Pendentes</p>
            <p className="text-2xl font-bold text-yellow-600">
              {reports.filter(r => r.status === 'pending').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Em Análise</p>
            <p className="text-2xl font-bold text-blue-600">
              {reports.filter(r => r.status === 'reviewing').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Resolvidas</p>
            <p className="text-2xl font-bold text-green-600">
              {reports.filter(r => r.status === 'resolved').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Descartadas</p>
            <p className="text-2xl font-bold text-slate-600">
              {reports.filter(r => r.status === 'dismissed').length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Reports List */}
      <Card>
        <CardHeader>
          <CardTitle>Denúncias Recebidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div 
                key={report.id}
                className="p-4 border rounded-lg hover:bg-slate-50"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={statusColors[report.status]}>
                        {report.status === 'pending' && 'Pendente'}
                        {report.status === 'reviewing' && 'Em Análise'}
                        {report.status === 'resolved' && 'Resolvida'}
                        {report.status === 'dismissed' && 'Descartada'}
                      </Badge>
                      <Badge variant="outline">{typeLabels[report.reported_type]}</Badge>
                      <Badge variant="outline">{reasonLabels[report.reason]}</Badge>
                    </div>
                    <h3 className="font-semibold text-slate-800">
                      Denúncia contra: {report.reported_name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{report.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                      <span>Por: {report.reporter_email}</span>
                      <span>•</span>
                      <span>{format(new Date(report.created_date), 'dd MMM yyyy HH:mm', { locale: ptBR })}</span>
                    </div>
                  </div>
                </div>

                {report.status === 'pending' && (
                  <div className="flex gap-2 mt-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUpdateStatus(report.id, 'reviewing')}
                    >
                      Analisar
                    </Button>
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleUpdateStatus(report.id, 'resolved', 'warning')}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Resolver
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUpdateStatus(report.id, 'dismissed')}
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      Descartar
                    </Button>
                  </div>
                )}

                {report.admin_notes && (
                  <div className="mt-3 p-3 bg-slate-100 rounded text-sm">
                    <p className="font-medium text-slate-700">Notas do Admin:</p>
                    <p className="text-slate-600">{report.admin_notes}</p>
                  </div>
                )}
              </div>
            ))}

            {reports.length === 0 && (
              <p className="text-center text-slate-500 py-8">
                Nenhuma denúncia encontrada
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
    </ProtectedRoute>
  );
}