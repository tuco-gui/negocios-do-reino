import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { 
  Play, 
  FileText, 
  CheckCircle, 
  ArrowLeft,
  ArrowRight,
  Download,
  BookOpen,
  Lock,
  ExternalLink
} from "lucide-react";
import ReactMarkdown from 'react-markdown';
import PageNavigation from "@/components/ui/PageNavigation";
import { createPageUrl } from "@/utils";

export default function Lesson() {
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('courseId');
  const lessonId = urlParams.get('lessonId');
  
  const [user, setUser] = useState(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
    };
    loadUser();
  }, []);

  const { data: course } = useQuery({
    queryKey: ['course', courseId],
    queryFn: async () => {
      const courses = await community.entities.Course.filter({ id: courseId });
      return courses[0];
    },
    enabled: !!courseId
  });

  const { data: lessons = [] } = useQuery({
    queryKey: ['lessons', courseId],
    queryFn: () => community.entities.Lesson.filter({ course_id: courseId }, 'order'),
    enabled: !!courseId
  });

  const { data: lesson, isLoading } = useQuery({
    queryKey: ['lesson', lessonId],
    queryFn: async () => {
      const lessons = await community.entities.Lesson.filter({ id: lessonId });
      return lessons[0];
    },
    enabled: !!lessonId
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

  const markCompleteMutation = useMutation({
    mutationFn: async () => {
      const completedLessons = enrollment?.completed_lessons || [];
      if (!completedLessons.includes(lessonId)) {
        const newCompleted = [...completedLessons, lessonId];
        const progress = Math.round((newCompleted.length / lessons.length) * 100);
        
        return await community.entities.Enrollment.update(enrollment.id, {
          completed_lessons: newCompleted,
          progress_percentage: progress,
          last_lesson_id: lessonId,
          ...(progress === 100 ? { completed_at: new Date().toISOString() } : {})
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['enrollment', user?.email, courseId]);
    }
  });

  const currentIndex = lessons.findIndex(l => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;
  const isCompleted = enrollment?.completed_lessons?.includes(lessonId);
  const progress = lessons.length > 0 
    ? Math.round(((enrollment?.completed_lessons?.length || 0) / lessons.length) * 100) 
    : 0;

  // Update last lesson viewed
  useEffect(() => {
    if (enrollment && lessonId && enrollment.last_lesson_id !== lessonId) {
      community.entities.Enrollment.update(enrollment.id, {
        last_lesson_id: lessonId
      });
    }
  }, [enrollment, lessonId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-64 mb-6 bg-slate-800" />
          <Skeleton className="h-[60vh] rounded-xl bg-slate-800" />
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-600 mb-2">Aula não encontrada</h2>
          <Link to={createPageUrl(`CourseDetail?id=${courseId}`)}>
            <Button variant="outline">Voltar para o Curso</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-3 px-4 sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={createPageUrl(`CourseDetail?id=${courseId}`)} className="text-slate-400 hover:text-white">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="hidden md:block">
              <p className="text-sm text-slate-400">{course?.title}</p>
              <p className="font-medium">{lesson.title}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <span className="text-slate-400">{progress}% concluído</span>
              <Progress value={progress} className="w-24 h-2 bg-slate-700" />
            </div>
            
            <div className="flex items-center gap-2">
              {prevLesson && (
                <Link to={createPageUrl(`Lesson?courseId=${courseId}&lessonId=${prevLesson.id}`)}>
                  <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-slate-800">
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    <span className="hidden sm:inline">Anterior</span>
                  </Button>
                </Link>
              )}
              {nextLesson && (
                <Link to={createPageUrl(`Lesson?courseId=${courseId}&lessonId=${nextLesson.id}`)}>
                  <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-slate-800">
                    <span className="hidden sm:inline">Próxima</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <PageNavigation backTo={`CourseDetail?id=${courseId}`} backLabel="Voltar ao Curso" />
        
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Video Player */}
            {lesson.type === 'video' && lesson.video_url && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="aspect-video bg-black rounded-xl overflow-hidden mb-6"
              >
                <iframe
                  src={lesson.video_url}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </motion.div>
            )}

            {/* PDF Viewer */}
            {lesson.type === 'pdf' && lesson.pdf_url && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                          <FileText className="w-6 h-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-800">Material em PDF</h3>
                          <p className="text-sm text-slate-500">Clique para visualizar ou baixar</p>
                        </div>
                      </div>
                      <a href={lesson.pdf_url} target="_blank" rel="noopener noreferrer">
                        <Button className="bg-red-500 hover:bg-red-600">
                          <Download className="w-4 h-4 mr-2" />
                          Baixar PDF
                        </Button>
                      </a>
                    </div>
                    <div className="aspect-[4/5] bg-slate-100 rounded-lg overflow-hidden">
                      <iframe
                        src={lesson.pdf_url}
                        className="w-full h-full"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Lesson Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <Badge variant="secondary" className="mb-2">
                        Aula {currentIndex + 1} de {lessons.length}
                      </Badge>
                      <h1 className="text-2xl font-bold text-slate-800">{lesson.title}</h1>
                    </div>
                    
                    <Button
                      variant={isCompleted ? "secondary" : "default"}
                      onClick={() => !isCompleted && markCompleteMutation.mutate()}
                      disabled={isCompleted || markCompleteMutation.isPending}
                      className={isCompleted ? 'bg-green-100 text-green-700' : 'bg-amber-500 hover:bg-amber-600'}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {isCompleted ? 'Concluída' : 'Marcar como Concluída'}
                    </Button>
                  </div>

                  {lesson.description && (
                    <p className="text-slate-600">{lesson.description}</p>
                  )}

                  {/* Text Content */}
                  {lesson.content && (
                    <div className="mt-6 pt-6 border-t">
                      <div className="prose prose-slate max-w-none">
                        <ReactMarkdown>{lesson.content}</ReactMarkdown>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Attachments */}
              {lesson.attachments && lesson.attachments.length > 0 && (
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-800 mb-4">Materiais Complementares</h3>
                    <div className="space-y-3">
                      {lesson.attachments.map((attachment, index) => (
                        <a
                          key={index}
                          href={attachment.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                          <Download className="w-5 h-5 text-slate-400" />
                          <span className="flex-1 text-slate-700">{attachment.name}</span>
                          <ExternalLink className="w-4 h-4 text-slate-400" />
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>

          {/* Sidebar - Lessons List */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-20"
            >
              <Card className="border-0 shadow-sm">
                <CardContent className="p-0">
                  <div className="p-4 border-b">
                    <h3 className="font-semibold text-slate-800">Conteúdo do Curso</h3>
                    <p className="text-sm text-slate-500 mt-1">
                      {enrollment?.completed_lessons?.length || 0} de {lessons.length} aulas concluídas
                    </p>
                  </div>
                  <div className="max-h-[60vh] overflow-y-auto divide-y">
                    {lessons.map((l, index) => {
                      const isCurrentLesson = l.id === lessonId;
                      const isLessonCompleted = enrollment?.completed_lessons?.includes(l.id);
                      
                      return (
                        <Link
                          key={l.id}
                          to={createPageUrl(`Lesson?courseId=${courseId}&lessonId=${l.id}`)}
                          className={`flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors ${
                            isCurrentLesson ? 'bg-amber-50 border-l-2 border-l-amber-500' : ''
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            isLessonCompleted ? 'bg-green-100 text-green-600' : 
                            isCurrentLesson ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {isLessonCompleted ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              <span className="text-xs font-medium">{index + 1}</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm truncate ${isCurrentLesson ? 'font-medium text-amber-700' : 'text-slate-700'}`}>
                              {l.title}
                            </p>
                            {l.duration_minutes && (
                              <p className="text-xs text-slate-400">{l.duration_minutes}min</p>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}