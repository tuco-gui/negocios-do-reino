import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community, supabase } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Play, 
  FileText, 
  Clock, 
  BookOpen, 
  CheckCircle, 
  Lock,
  Heart,
  ArrowLeft,
  BarChart
} from "lucide-react";
import PageNavigation from "@/components/ui/PageNavigation";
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

const difficultyLabels = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado"
};

export default function CourseDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('id');
  
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me().catch(()=>null);
      if(!userData)return;
      setUser(userData);
      
      const profiles = await community.entities.UserProfile.filter({ user_email: userData.email });
      if (profiles.length > 0) {
        setUserProfile(profiles[0]);
      }
    };
    loadUser();
  }, []);

  const { data: course, isLoading: courseLoading } = useQuery({
    queryKey: ['course', courseId],
    queryFn: async () => {
      const courses = await community.entities.Course.filter({ id: courseId });
      return courses[0];
    },
    enabled: !!courseId
  });

  const { data: lessons = [], isLoading: lessonsLoading } = useQuery({
    queryKey: ['lessons', courseId],
    queryFn: async () => {const {data,error}=await supabase.rpc('public_course_lessons',{course:courseId});if(error)throw error;return data||[];},
    enabled: !!courseId
  });

  const { data: enrollment } = useQuery({
    queryKey: ['enrollment', user?.email, courseId],
    queryFn: async () => {
      const enrollments = await community.entities.Enrollment.filter({ 
        user_email: user?.email, 
        course_id: courseId 
      });
      return enrollments[0];
    },
    enabled: !!user?.email && !!courseId
  });

  const { data: userPlan } = useQuery({
    queryKey: ['userPlan', userProfile?.membership_type],
    queryFn: async () => {
      if (!userProfile?.membership_type) return null;
      const plans = await community.entities.Plan.filter({ 
        slug: userProfile.membership_type,
        is_active: true 
      });
      return plans[0] || null;
    },
    enabled: !!userProfile?.membership_type
  });

  const enrollMutation = useMutation({
    mutationFn: async () => {
      return await community.entities.Enrollment.create({
        user_email: user.email,
        course_id: courseId,
        progress_percentage: 0,
        completed_lessons: []
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['enrollment', user?.email, courseId]);
    }
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      return await community.entities.Enrollment.update(enrollment.id, {
        is_favorite: !enrollment.is_favorite
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['enrollment', user?.email, courseId]);
    }
  });

  const isPremium = userProfile?.membership_type === 'premium';
  
  // Verificar acesso por plano
  const hasAccessByPlan = () => {
    if (user?.role === 'admin') return true;
    if (course?.is_free) return true;
    if (!userPlan) return false;
    
    // Se o plano tem allowed_course_ids vazio, significa acesso a todos os cursos
    if (!userPlan.allowed_course_ids || userPlan.allowed_course_ids.length === 0) {
      return isPremium; // Fallback para lógica antiga
    }
    
    // Verificar se o curso está na lista de permitidos
    return userPlan.allowed_course_ids.includes(courseId);
  };
  
  const hasAccess = hasAccessByPlan();
  const isEnrolled = !!enrollment;

  const completedLessons = enrollment?.completed_lessons || [];
  const progress = lessons.length > 0 
    ? Math.round((completedLessons.length / lessons.length) * 100) 
    : 0;

  if (courseLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Skeleton className="h-64 rounded-xl mb-6" />
            <Skeleton className="h-8 w-3/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div>
            <Skeleton className="h-96 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-600 mb-2">Curso não encontrado</h2>
          <Link to={createPageUrl("Courses")}>
            <Button variant="outline">Voltar para Cursos</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <PageNavigation backTo="Courses" backLabel="Voltar aos Cursos" />
          <Link to={createPageUrl("Home")}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para Home
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Cover */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-2xl overflow-hidden mb-6"
            >
              <img 
                src={course.thumbnail_url || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop"} 
                alt={course.title}
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {!hasAccess && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Lock className="w-12 h-12 mx-auto mb-3" />
                    <p className="font-semibold">Curso Premium</p>
                    <p className="text-sm text-white/80">Assine para ter acesso</p>
                  </div>
                </div>
              )}

              <div className="absolute bottom-4 left-4 flex gap-2">
                <Badge className={course.is_free ? "bg-green-500" : "bg-amber-500"}>
                  {course.is_free ? "Gratuito" : "Premium"}
                </Badge>
                <Badge variant="secondary" className="bg-white/90">
                  {course.type === 'video' && <Play className="w-3 h-3 mr-1" />}
                  {course.type === 'pdf' && <FileText className="w-3 h-3 mr-1" />}
                  {course.type === 'mixed' && <BookOpen className="w-3 h-3 mr-1" />}
                  {course.type === 'video' ? 'Vídeo' : course.type === 'pdf' ? 'PDF' : 'Misto'}
                </Badge>
              </div>
            </motion.div>

            {/* Title & Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <Badge variant="secondary" className="mb-2">
                    {categoryLabels[course.category]}
                  </Badge>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
                    {course.title}
                  </h1>
                </div>
                {isEnrolled && (
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => toggleFavoriteMutation.mutate()}
                    className={enrollment?.is_favorite ? 'text-red-500 border-red-200' : ''}
                  >
                    <Heart className={`w-5 h-5 ${enrollment?.is_favorite ? 'fill-current' : ''}`} />
                  </Button>
                )}
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-6">
                {course.duration_minutes && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {Math.floor(course.duration_minutes / 60)}h {course.duration_minutes % 60}min
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {lessons.length} aulas
                </span>
                <span className="flex items-center gap-1">
                  <BarChart className="w-4 h-4" />
                  {difficultyLabels[course.difficulty_level]}
                </span>
              </div>

              <p className="text-slate-600 mb-8">
                {course.description}
              </p>
            </motion.div>

            {/* What You'll Learn */}
            {course.what_you_learn && course.what_you_learn.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="border-0 shadow-sm mb-6">
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">O que você vai aprender</h2>
                    <div className="grid md:grid-cols-2 gap-3">
                      {course.what_you_learn.map((item, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-600">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Lessons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Conteúdo do Curso</h2>
              <Card className="border-0 shadow-sm">
                <CardContent className="p-0">
                  {lessonsLoading ? (
                    <div className="p-4 space-y-4">
                      {[1, 2, 3].map(i => (
                        <Skeleton key={i} className="h-16" />
                      ))}
                    </div>
                  ) : (
                    <div className="divide-y">
                      {lessons.map((lesson, index) => {
                        const isCompleted = completedLessons.includes(lesson.id);
                        const isAccessible = hasAccess || lesson.is_free_preview;
                        
                        return (
                          <div 
                            key={lesson.id}
                            className={`flex items-center gap-4 p-4 ${isAccessible && isEnrolled ? 'hover:bg-slate-50 cursor-pointer' : ''}`}
                            onClick={() => {
                              if (isAccessible && isEnrolled) {
                                window.location.href = createPageUrl(`Lesson?courseId=${courseId}&lessonId=${lesson.id}`);
                              }
                            }}
                          >
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                              isCompleted ? 'bg-green-100 text-green-600' : 
                              isAccessible ? 'bg-slate-100 text-slate-600' : 'bg-slate-100 text-slate-400'
                            }`}>
                              {isCompleted ? (
                                <CheckCircle className="w-5 h-5" />
                              ) : !isAccessible ? (
                                <Lock className="w-4 h-4" />
                              ) : lesson.type === 'video' ? (
                                <Play className="w-4 h-4" />
                              ) : (
                                <FileText className="w-4 h-4" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-400">Aula {index + 1}</span>
                                {lesson.is_free_preview && !course.is_free && (
                                  <Badge variant="secondary" className="text-xs">Prévia Grátis</Badge>
                                )}
                              </div>
                              <h3 className={`font-medium truncate ${isAccessible ? 'text-slate-800' : 'text-slate-400'}`}>
                                {lesson.title}
                              </h3>
                            </div>
                            {lesson.duration_minutes && (
                              <span className="text-sm text-slate-400">
                                {lesson.duration_minutes}min
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-6"
            >
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  {/* Instructor */}
                  {course.instructor_name && (
                    <div className="flex items-center gap-3 mb-6 pb-6 border-b">
                      <img 
                        src={course.instructor_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(course.instructor_name)}&background=random`}
                        alt={course.instructor_name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm text-slate-500">Instrutor</p>
                        <p className="font-medium text-slate-800">{course.instructor_name}</p>
                      </div>
                    </div>
                  )}

                  {/* Progress */}
                  {isEnrolled && (
                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Seu progresso</span>
                        <span className="font-medium text-slate-800">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <p className="text-xs text-slate-400 mt-2">
                        {completedLessons.length} de {lessons.length} aulas concluídas
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  {!user ? (<Button className="w-full bg-amber-500 hover:bg-amber-600" onClick={()=>community.auth.redirectToLogin(window.location.href)}>Entre ou cadastre-se para começar</Button>) : hasAccess ? (
                    isEnrolled ? (
                      <Link to={createPageUrl(`Lesson?courseId=${courseId}&lessonId=${enrollment.last_lesson_id || lessons[0]?.id}`)}>
                        <Button className="w-full bg-amber-500 hover:bg-amber-600">
                          <Play className="w-4 h-4 mr-2" />
                          {progress > 0 ? 'Continuar Curso' : 'Começar Curso'}
                        </Button>
                      </Link>
                    ) : (
                      <Button 
                        className="w-full bg-amber-500 hover:bg-amber-600"
                        onClick={() => enrollMutation.mutate()}
                        disabled={enrollMutation.isPending}
                      >
                        {enrollMutation.isPending ? 'Matriculando...' : 'Começar Curso'}
                      </Button>
                    )
                  ) : (
                    <div className="space-y-3">
                      <div className="text-center p-4 bg-amber-50 rounded-lg">
                        <Lock className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                        <p className="text-sm text-slate-600">
                          Este curso é exclusivo para membros Premium
                        </p>
                      </div>
                      <Link to={createPageUrl("Plans")}>
                        <Button className="w-full bg-amber-500 hover:bg-amber-600">
                          Ver Planos Premium
                        </Button>
                      </Link>
                    </div>
                  )}

                  {/* Requirements */}
                  {course.requirements && course.requirements.length > 0 && (
                    <div className="mt-6 pt-6 border-t">
                      <h3 className="font-medium text-slate-800 mb-3">Pré-requisitos</h3>
                      <ul className="space-y-2">
                        {course.requirements.map((req, index) => (
                          <li key={index} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-1.5 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}