import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  BookOpen, 
  Building2, 
  Heart, 
  ArrowRight,
  Play,
  Crown,
  Calendar,
  TrendingUp,
  CheckCircle,
  Clock
} from "lucide-react";
import CourseCard from "@/components/cards/CourseCard";
import DevotionalCard from "@/components/cards/DevotionalCard";
import StreakWidget from "@/components/spiritual/StreakWidget";
import SpiritualJourney from "@/components/spiritual/SpiritualJourney";
import { createPageUrl } from "@/utils";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
      
      const profiles = await community.entities.UserProfile.filter({ user_email: userData.email });
      if (profiles.length > 0) {
        setUserProfile(profiles[0]);
      }
    };
    loadUser();
  }, []);

  const { data: courses = [], isLoading: coursesLoading } = useQuery({
    queryKey: ['courses'],
    queryFn: () => community.entities.Course.filter({ is_published: true }, '-created_date', 4),
  });

  const { data: enrollments = [] } = useQuery({
    queryKey: ['enrollments', user?.email],
    queryFn: () => community.entities.Enrollment.filter({ user_email: user?.email }),
    enabled: !!user?.email
  });

  const { data: devotionals = [], isLoading: devotionalsLoading } = useQuery({
    queryKey: ['devotionals'],
    queryFn: () => community.entities.Devotional.filter({ is_published: true }, '-publish_date', 3),
  });

  const { data: businesses = [] } = useQuery({
    queryKey: ['userBusinesses', user?.email],
    queryFn: () => community.entities.Business.filter({ owner_email: user?.email }),
    enabled: !!user?.email
  });

  const { data: streak } = useQuery({
    queryKey: ['streak', user?.email],
    queryFn: async () => {
      const streaks = await community.entities.UserReadingStreak.filter({ user_email: user?.email });
      return streaks[0] || null;
    },
    enabled: !!user?.email
  });

  const isPremium = userProfile?.membership_type === 'premium';
  const completedCourses = enrollments.filter(e => e.progress_percentage === 100).length;
  const inProgressCourses = enrollments.filter(e => e.progress_percentage > 0 && e.progress_percentage < 100);
  const today = new Date().toISOString().split('T')[0];
  const todayDevotional = devotionals.find(d => d.publish_date === today) || devotionals[0];

  const getEnrollmentForCourse = (courseId) => {
    return enrollments.find(e => e.course_id === courseId);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
              Olá, {user?.full_name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-slate-500">
              Bem-vindo de volta à Conexão Sobrenatural
            </p>
          </motion.div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">{enrollments.length}</p>
                    <p className="text-xs text-slate-500">Cursos Iniciados</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">{completedCourses}</p>
                    <p className="text-xs text-slate-500">Concluídos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">{businesses.length}</p>
                    <p className="text-xs text-slate-500">Meus Negócios</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${isPremium ? 'bg-amber-100' : 'bg-slate-100'} flex items-center justify-center`}>
                    <Crown className={`w-5 h-5 ${isPremium ? 'text-amber-600' : 'text-slate-400'}`} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{isPremium ? 'Premium' : 'Free'}</p>
                    <p className="text-xs text-slate-500">Seu Plano</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            {inProgressCourses.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-500" />
                    Continue de Onde Parou
                  </h2>
                </div>
                <Card className="border-0 shadow-md bg-gradient-to-r from-amber-500 to-orange-500 text-white overflow-hidden">
                  <CardContent className="p-6">
                    {(() => {
                      const enrollment = inProgressCourses[0];
                      const course = courses.find(c => c.id === enrollment.course_id);
                      if (!course) return null;
                      return (
                        <div className="flex items-center gap-6">
                          <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-white/10">
                            <img 
                              src={course.thumbnail_url || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200"} 
                              alt={course.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-white/80 mb-1">Continuar curso</p>
                            <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                            <div className="flex items-center gap-4">
                              <Progress value={enrollment.progress_percentage} className="flex-1 h-2 bg-white/20" />
                              <span className="text-sm font-medium">{enrollment.progress_percentage}%</span>
                            </div>
                          </div>
                          <Link to={createPageUrl(`CourseDetail?id=${course.id}`)}>
                            <Button variant="secondary" className="bg-white text-amber-600 hover:bg-white/90">
                              <Play className="w-4 h-4 mr-2" />
                              Continuar
                            </Button>
                          </Link>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-800">Cursos em Destaque</h2>
                <Link to={createPageUrl("Courses")} className="text-sm text-amber-600 hover:underline flex items-center gap-1">
                  Ver todos <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              {coursesLoading ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {[1, 2].map(i => (
                    <Card key={i} className="border-0 shadow-sm">
                      <Skeleton className="h-40 rounded-t-lg" />
                      <CardContent className="p-4">
                        <Skeleton className="h-5 w-3/4 mb-2" />
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-1/2" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {courses.slice(0, 2).map(course => (
                    <Link key={course.id} to={createPageUrl(`CourseDetail?id=${course.id}`)}>
                      <CourseCard 
                        course={course}
                        enrollment={getEnrollmentForCourse(course.id)}
                        isPremiumUser={isPremium}
                      />
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Spiritual Journey Widget */}
            {user && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
              >
                <SpiritualJourney userEmail={user?.email} />
              </motion.div>
            )}

            {/* Today's Devotional */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-rose-500" />
                  Devocional de Hoje
                </h2>
              </div>
              
              {devotionalsLoading ? (
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-4">
                    <Skeleton className="h-5 w-3/4 mb-2" />
                    <Skeleton className="h-20 w-full mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ) : todayDevotional ? (
                <Link to={createPageUrl(`DevotionalDetail?id=${todayDevotional.id}`)}>
                  <DevotionalCard devotional={todayDevotional} />
                </Link>
              ) : (
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <Heart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">Nenhum devocional disponível hoje</p>
                  </CardContent>
                </Card>
              )}
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Ações Rápidas</h2>
              <div className="space-y-3">
                <Link to={createPageUrl("BusinessDirectory")} className="block">
                  <Card className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-800 group-hover:text-amber-600 transition-colors">
                          Explorar Catálogo
                        </p>
                        <p className="text-sm text-slate-500">Encontre parceiros de negócio</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-600 transition-colors" />
                    </CardContent>
                  </Card>
                </Link>

                <Link to={createPageUrl("MyBusiness")} className="block">
                  <Card className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
                          Meu Negócio
                        </p>
                        <p className="text-sm text-slate-500">Edite seu cartão de visita</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                    </CardContent>
                  </Card>
                </Link>

                <Link to={createPageUrl("SpiritualHome")} className="block">
                  <Card className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center">
                        <Heart className="w-5 h-5 text-rose-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-800 group-hover:text-rose-600 transition-colors">
                          Espiritual
                        </p>
                        <p className="text-sm text-slate-500">Devocionais e recursos espirituais</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-rose-600 transition-colors" />
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </motion.div>

            {/* Upgrade Banner */}
            {!isPremium && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
                  <CardContent className="p-6">
                    <Crown className="w-10 h-10 text-amber-400 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Seja Premium</h3>
                    <p className="text-sm text-slate-300 mb-4">
                      Tenha acesso a todos os cursos, destaque no catálogo e muito mais.
                    </p>
                    <Link to={createPageUrl("Plans")}>
                      <Button className="w-full bg-amber-500 hover:bg-amber-600">
                        Ver Planos
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}