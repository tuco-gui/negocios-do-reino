import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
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
  financas: "Finanças",
  marketing: "Marketing",
  lideranca: "Liderança",
  gestao: "Gestão",
  fe_proposito: "Fé & Propósito",
  vendas: "Vendas",
  desenvolvimento_pessoal: "Desenvolvimento Pessoal",
  relacionamentos: "Relacionamentos"
};

export default function MyCourses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
    };
    loadUser();
  }, []);

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['my-courses', user?.email],
    queryFn: () => community.entities.Course.filter({ created_by: user?.email }, '-created_date'),
    enabled: !!user?.email
  });

  const filteredCourses = courses.filter(c =>
    c.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const publishedCourses = courses.filter(c => c.is_published);
  const draftCourses = courses.filter(c => !c.is_published);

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
          <h1 className="text-3xl font-bold text-slate-800">Meus Cursos</h1>
          <p className="text-slate-600 mt-1">Gerencie seus cursos e treinamentos</p>
        </div>
        <Link to={createPageUrl("CreateCourse")}>
          <Button className="bg-purple-500 hover:bg-purple-600">
            <Plus className="w-5 h-5 mr-2" />
            Novo Curso
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Total</p>
            <p className="text-2xl font-bold text-slate-800">{courses.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Publicados</p>
            <p className="text-2xl font-bold text-green-600">{publishedCourses.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-slate-600">Aguardando Aprovação</p>
            <p className="text-2xl font-bold text-yellow-600">{draftCourses.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar cursos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Courses List */}
      <Card>
        <CardHeader>
          <CardTitle>Seus Cursos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCourses.map((course) => (
              <div 
                key={course.id}
                className="flex items-start gap-4 p-4 border rounded-lg hover:bg-slate-50"
              >
                {course.thumbnail_url && (
                  <img 
                    src={course.thumbnail_url}
                    alt={course.title}
                    className="w-24 h-16 rounded-lg object-cover"
                  />
                )}
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">{course.title}</h3>
                  <p className="text-sm text-slate-600 line-clamp-1">{course.short_description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      {categoryLabels[course.category]}
                    </Badge>
                    {course.is_published ? (
                      <Badge className="bg-green-100 text-green-700 text-xs">Publicado</Badge>
                    ) : (
                      <Badge className="bg-yellow-100 text-yellow-700 text-xs">Aguardando Aprovação</Badge>
                    )}
                    <span className="text-xs text-slate-500">{course.lessons_count || 0} aulas</span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {format(new Date(course.created_date), 'dd/MM/yyyy', { locale: ptBR })}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {course.is_published && (
                    <Link to={createPageUrl(`CourseDetail?id=${course.id}`)}>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                  )}
                  <Link to={createPageUrl(`EditCourse?id=${course.id}`)}>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}

            {filteredCourses.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-500">
                  {searchTerm ? 'Nenhum curso encontrado' : 'Você ainda não criou nenhum curso'}
                </p>
                <Link to={createPageUrl("CreateCourse")}>
                  <Button className="mt-4 bg-purple-500 hover:bg-purple-600">
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Primeiro Curso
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
              <p>Todos os cursos criados ou editados por você passarão por aprovação do administrador antes de serem publicados. Você será notificado quando seu curso for aprovado.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}