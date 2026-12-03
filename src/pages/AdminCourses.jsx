import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Search, Eye, Edit, Plus, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Link } from 'react-router-dom';
import { createPageUrl } from "@/utils";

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

export default function AdminCourses() {
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['admin-courses'],
    queryFn: () => community.entities.Course.list('-created_date', 200)
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => community.entities.Course.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-courses'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => community.entities.Course.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-courses'] });
    }
  });

  const filteredCourses = courses.filter(c =>
    c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.instructor_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggle = (course, field) => {
    updateMutation.mutate({
      id: course.id,
      data: { [field]: !course[field] }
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
          <h1 className="text-3xl font-bold text-slate-800">Gerenciar Cursos</h1>
          <p className="text-slate-600 mt-1">Publicar e gerenciar cursos da plataforma</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-slate-800 text-white">
            {courses.length} cursos
          </Badge>
          <Link to={createPageUrl("CreateCourse")}>
            <Button className="bg-green-500 hover:bg-green-600">
              <Plus className="w-4 h-4 mr-2" />
              Novo Curso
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
              placeholder="Buscar por título ou instrutor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Pending Approval Section */}
      {courses.filter(c => !c.is_published).length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-amber-800 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Cursos Aguardando Publicação ({courses.filter(c => !c.is_published).length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {courses.filter(c => !c.is_published).map((course) => (
                <div 
                  key={course.id}
                  className="flex items-center gap-4 p-4 bg-white border border-amber-200 rounded-lg"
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
                    <p className="text-sm text-slate-600">
                      {course.instructor_name} • {categoryLabels[course.category]}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {course.lessons_count || 0} aulas
                      </Badge>
                      {course.is_free ? (
                        <Badge className="bg-green-100 text-green-700 text-xs">Gratuito</Badge>
                      ) : (
                        <Badge className="bg-amber-100 text-amber-700 text-xs">Premium</Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      className="bg-green-500 hover:bg-green-600"
                      onClick={() => handleToggle(course, 'is_published')}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Publicar
                    </Button>

                    <Link to={createPageUrl(`EditCourse?id=${course.id}`)}>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>

                    <Link to={createPageUrl(`CourseDetail?id=${course.id}`)}>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>

                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        if (confirm('Deseja excluir este curso?')) {
                          deleteMutation.mutate(course.id);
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

      {/* Courses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Todos os Cursos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCourses.map((course) => (
              <div 
                key={course.id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-slate-50"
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
                  <p className="text-sm text-slate-600">
                    {course.instructor_name} • {categoryLabels[course.category]}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {course.lessons_count || 0} aulas
                    </Badge>
                    {course.is_free ? (
                      <Badge className="bg-green-100 text-green-700 text-xs">Gratuito</Badge>
                    ) : (
                      <Badge className="bg-amber-100 text-amber-700 text-xs">Premium</Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={course.is_published}
                      onCheckedChange={() => handleToggle(course, 'is_published')}
                    />
                    <span className="text-sm text-slate-600">Publicado</span>
                  </div>

                  <Link to={createPageUrl(`EditCourse?id=${course.id}`)}>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>

                  <Link to={createPageUrl(`CourseDetail?id=${course.id}`)}>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>

                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => {
                      if (confirm('Deseja excluir este curso?')) {
                        deleteMutation.mutate(course.id);
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            ))}

            {filteredCourses.length === 0 && (
              <p className="text-center text-slate-500 py-8">
                Nenhum curso encontrado
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
    </ProtectedRoute>
  );
}