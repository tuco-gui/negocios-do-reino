import React, { useState, useEffect } from 'react';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import StreakChart from "@/components/spiritual/StreakChart";
import { 
  Flame, 
  BookOpen, 
  Calendar, 
  TrendingUp,
  Award,
  Target
} from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function SpiritualStats() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const isAuthenticated = await community.auth.isAuthenticated();
        if (isAuthenticated) {
          const userData = await community.auth.me();
          setUser(userData);
        }
      } catch (error) {
        console.error('Error loading user:', error);
      }
    };
    loadUser();
  }, []);

  // Buscar dados do usuário
  const { data: streak } = useQuery({
    queryKey: ['streak', user?.email],
    queryFn: async () => {
      const streaks = await community.entities.UserReadingStreak.filter({ user_email: user?.email });
      return streaks[0] || null;
    },
    enabled: !!user?.email
  });

  const { data: achievements = [] } = useQuery({
    queryKey: ['achievements', user?.email],
    queryFn: () => community.entities.Achievement.filter({ user_email: user?.email }),
    enabled: !!user?.email
  });

  const { data: bibleProgress } = useQuery({
    queryKey: ['bibleProgress', user?.email],
    queryFn: async () => {
      const progress = await community.entities.UserBibleProgress.filter({ user_email: user?.email });
      return progress[0] || null;
    },
    enabled: !!user?.email
  });

  const { data: completedPlans = [] } = useQuery({
    queryKey: ['completedPlans', user?.email],
    queryFn: () => community.entities.UserPlanProgress.filter({ 
      user_email: user?.email,
      completed: true 
    }),
    enabled: !!user?.email
  });

  // Gerar calendário do mês atual
  const generateMonthCalendar = () => {
    const today = new Date();
    const start = startOfMonth(today);
    const end = endOfMonth(today);
    const days = eachDayOfInterval({ start, end });
    
    return days;
  };

  const monthDays = generateMonthCalendar();

  // Estatísticas gerais
  const stats = [
    {
      icon: Flame,
      label: "Ofensiva Atual",
      value: streak?.current_streak || 0,
      suffix: "dias",
      color: "text-orange-600"
    },
    {
      icon: TrendingUp,
      label: "Maior Ofensiva",
      value: streak?.longest_streak || 0,
      suffix: "dias",
      color: "text-blue-600"
    },
    {
      icon: BookOpen,
      label: "Capítulos Lidos",
      value: bibleProgress?.total_chapters_read || 0,
      suffix: "",
      color: "text-purple-600"
    },
    {
      icon: Calendar,
      label: "Total de Dias",
      value: streak?.total_days_read || 0,
      suffix: "dias",
      color: "text-green-600"
    },
    {
      icon: Target,
      label: "Planos Completos",
      value: completedPlans.length,
      suffix: "",
      color: "text-amber-600"
    },
    {
      icon: Award,
      label: "Conquistas",
      value: achievements.length,
      suffix: "",
      color: "text-rose-600"
    }
  ];

  return (
    <SpiritualLayout>
      <div className="max-w-4xl mx-auto p-4 pb-20">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Suas Estatísticas</h1>
          <p className="text-slate-600">Acompanhe sua jornada espiritual</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    <span className="text-xs text-slate-600">{stat.label}</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-slate-800">{stat.value}</span>
                    {stat.suffix && <span className="text-sm text-slate-500">{stat.suffix}</span>}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Gráfico de Evolução */}
        {streak && streak.current_streak > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-6"
          >
            <StreakChart streak={streak} />
          </motion.div>
        )}

        {/* Calendário de Leitura */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-6"
        >
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Calendário de Leitura - {format(new Date(), 'MMMM yyyy', { locale: ptBR })}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, i) => (
                  <div key={i} className="text-center text-xs font-semibold text-slate-400 pb-2">
                    {day}
                  </div>
                ))}
                {monthDays.map((day, index) => {
                  const isCurrentDay = isToday(day);
                  const dayNumber = format(day, 'd');
                  
                  return (
                    <div
                      key={index}
                      className={`aspect-square rounded-lg flex items-center justify-center text-sm ${
                        isCurrentDay 
                          ? 'bg-orange-500 text-white font-bold ring-2 ring-orange-300' 
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {dayNumber}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-orange-500"></div>
                  <span>Dia atual</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-slate-100"></div>
                  <span>Outros dias</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Progresso nos Planos */}
        {completedPlans.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-6"
          >
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Planos Concluídos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {completedPlans.slice(0, 5).map((plan) => (
                    <div key={plan.id} className="flex items-center justify-between py-2 border-b last:border-0">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                          <BookOpen className="w-4 h-4 text-green-600" />
                        </div>
                        <span className="text-sm text-slate-700">Plano Devocional</span>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Concluído
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Mensagem de incentivo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white">
            <CardContent className="p-6 text-center">
              <Flame className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-xl font-bold mb-2">Continue Assim!</h3>
              <p className="text-white/90">
                {streak?.current_streak > 0 
                  ? `Você está há ${streak.current_streak} ${streak.current_streak === 1 ? 'dia' : 'dias'} mantendo sua jornada espiritual!`
                  : 'Comece sua jornada espiritual hoje mesmo!'}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </SpiritualLayout>
  );
}