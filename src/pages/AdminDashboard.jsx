import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Building2, BookOpen, Heart, FileText, AlertCircle, TrendingUp } from "lucide-react";
import { Link } from 'react-router-dom';
import { createPageUrl } from "@/utils";

export default function AdminDashboard() {
  const { data: users = [] } = useQuery({
    queryKey: ['users-count'],
    queryFn: () => community.entities.User.list()
  });

  const { data: businesses = [] } = useQuery({
    queryKey: ['businesses-count'],
    queryFn: () => community.entities.Business.list()
  });

  const { data: courses = [] } = useQuery({
    queryKey: ['courses-count'],
    queryFn: () => community.entities.Course.list()
  });

  const { data: devotionals = [] } = useQuery({
    queryKey: ['devotionals-count'],
    queryFn: () => community.entities.Devotional.list()
  });

  const { data: articles = [] } = useQuery({
    queryKey: ['articles-count'],
    queryFn: () => community.entities.Article.list()
  });

  const { data: reports = [] } = useQuery({
    queryKey: ['reports-count'],
    queryFn: () => community.entities.Report.list()
  });

  const { data: leads = [] } = useQuery({
    queryKey: ['leads-count'],
    queryFn: () => community.entities.EbookLead.list()
  });

  const stats = [
    {
      label: "Total de Usuários",
      value: users.length,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-100",
      href: "AdminUsers"
    },
    {
      label: "Empresas Cadastradas",
      value: businesses.length,
      icon: Building2,
      color: "text-orange-600",
      bg: "bg-orange-100",
      href: "AdminBusinesses"
    },
    {
      label: "Cursos",
      value: courses.length,
      icon: BookOpen,
      color: "text-purple-600",
      bg: "bg-purple-100",
      href: "AdminCourses"
    },
    {
      label: "Devocionais",
      value: devotionals.length,
      icon: Heart,
      color: "text-red-600",
      bg: "bg-red-100",
      href: "AdminDevotionals"
    },
    {
      label: "Artigos",
      value: articles.length,
      icon: FileText,
      color: "text-teal-600",
      bg: "bg-teal-100",
      href: "AdminArticles"
    },
    {
      label: "Leads Capturados",
      value: leads.length,
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-100",
      href: "AdminLeads"
    }
  ];

  const pendingReports = reports.filter(r => r.status === 'pending').length;
  const pendingBusinesses = businesses.filter(b => !b.is_published).length;
  const pendingArticles = articles.filter(a => !a.is_published && a.author_type === 'member').length;

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard Administrativo</h1>
        <p className="text-slate-600 mt-1">Visão geral da plataforma</p>
      </div>

      {/* Alerts */}
      {(pendingReports > 0 || pendingBusinesses > 0 || pendingArticles > 0) && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-yellow-800">Ações Pendentes</h3>
                <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                  {pendingReports > 0 && (
                    <li>• {pendingReports} denúncia(s) aguardando análise</li>
                  )}
                  {pendingBusinesses > 0 && (
                    <li>• {pendingBusinesses} empresa(s) aguardando aprovação</li>
                  )}
                  {pendingArticles > 0 && (
                    <li>• {pendingArticles} artigo(s) de membros aguardando aprovação</li>
                  )}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Link key={stat.label} to={createPageUrl(stat.href)}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            <Link to={createPageUrl("AdminBusinesses")}>
              <button className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 transition-colors">
                <Building2 className="w-5 h-5 text-orange-600 mb-2" />
                <p className="font-semibold text-slate-800">Aprovar Empresas</p>
                <p className="text-sm text-slate-600">{pendingBusinesses} aguardando</p>
              </button>
            </Link>

            <Link to={createPageUrl("AdminArticles")}>
              <button className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 transition-colors">
                <FileText className="w-5 h-5 text-teal-600 mb-2" />
                <p className="font-semibold text-slate-800">Revisar Artigos</p>
                <p className="text-sm text-slate-600">{pendingArticles} aguardando</p>
              </button>
            </Link>

            <Link to={createPageUrl("AdminReports")}>
              <button className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 transition-colors">
                <AlertCircle className="w-5 h-5 text-red-600 mb-2" />
                <p className="font-semibold text-slate-800">Ver Denúncias</p>
                <p className="text-sm text-slate-600">{pendingReports} pendentes</p>
              </button>
            </Link>

            <Link to={createPageUrl("AdminLeads")}>
              <button className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 transition-colors">
                <TrendingUp className="w-5 h-5 text-green-600 mb-2" />
                <p className="font-semibold text-slate-800">Exportar Leads</p>
                <p className="text-sm text-slate-600">{leads.length} leads</p>
              </button>
            </Link>

            <Link to={createPageUrl("AdminCourses")}>
              <button className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 transition-colors">
                <BookOpen className="w-5 h-5 text-purple-600 mb-2" />
                <p className="font-semibold text-slate-800">Gerenciar Cursos</p>
                <p className="text-sm text-slate-600">{courses.length} cursos</p>
              </button>
            </Link>

            <Link to={createPageUrl("AdminDevotionals")}>
              <button className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 transition-colors">
                <Heart className="w-5 h-5 text-red-600 mb-2" />
                <p className="font-semibold text-slate-800">Agendar Devocionais</p>
                <p className="text-sm text-slate-600">{devotionals.length} publicados</p>
              </button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
    </ProtectedRoute>
  );
}