import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import AchievementToast from "@/components/gamification/AchievementToast";
import { useAchievements } from "@/components/gamification/useAchievements";
import { 
  BookOpen, 
  Check, 
  ChevronLeft, 
  ChevronRight,
  Calendar
} from "lucide-react";
import { createPageUrl } from "@/utils";

export default function DevotionalPlanView() {
  const urlParams = new URLSearchParams(window.location.search);
  const planId = urlParams.get('planId');
  const dayParam = parseInt(urlParams.get('day') || '1');
  const queryClient = useQueryClient();

  const [user, setUser] = useState(null);
  const [currentDay, setCurrentDay] = useState(dayParam);
  const [reflectionText, setReflectionText] = useState('');
  const [completed, setCompleted] = useState(false);

  const { newAchievement, recordReading, recordPlanComplete } = useAchievements(user?.email);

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

  const { data: plan } = useQuery({
    queryKey: ['devotionalPlan', planId],
    queryFn: async () => {
      const plans = await community.entities.DevotionalPlan.filter({ id: planId });
      return plans[0];
    },
    enabled: !!planId
  });

  const { data: dayContent, isLoading } = useQuery({
    queryKey: ['planDay', planId, currentDay],
    queryFn: async () => {
      const days = await community.entities.DevotionalPlanDay.filter({ 
        plan_id: planId, 
        day_number: currentDay 
      });
      return days[0];
    },
    enabled: !!planId && !!currentDay
  });

  const { data: userProgress } = useQuery({
    queryKey: ['userPlanProgress', user?.email, planId],
    queryFn: async () => {
      const progress = await community.entities.UserPlanProgress.filter({ 
        user_email: user?.email, 
        plan_id: planId 
      });
      return progress[0];
    },
    enabled: !!user?.email && !!planId
  });

  const completeDayMutation = useMutation({
    mutationFn: async () => {
      const completedDays = [...(userProgress.completed_days || []), currentDay];
      const isLastDay = currentDay === plan.duration_days;
      
      return await community.entities.UserPlanProgress.update(userProgress.id, {
        current_day: isLastDay ? currentDay : currentDay + 1,
        completed_days: completedDays,
        last_read_at: new Date().toISOString(),
        completed: isLastDay,
        completed_at: isLastDay ? new Date().toISOString() : undefined
      });
    },
    onSuccess: async (data) => {
      queryClient.invalidateQueries({ queryKey: ['userPlanProgress'] });
      setCompleted(true);
      
      // Registrar leitura e atualizar streak
      await recordReading('devotional');
      
      // Se completou o plano inteiro, registrar conquista
      if (currentDay === plan.duration_days) {
        recordPlanComplete();
      }
    }
  });

  const handleComplete = () => {
    if(!user){community.auth.redirectToLogin(window.location.href);return;}
    completeDayMutation.mutate();
  };

  const handleNextDay = () => {
    if (currentDay < plan?.duration_days) {
      setCurrentDay(currentDay + 1);
      setCompleted(false);
      window.history.pushState({}, '', `?planId=${planId}&day=${currentDay + 1}`);
    }
  };

  const handlePrevDay = () => {
    if (currentDay > 1) {
      setCurrentDay(currentDay - 1);
      setCompleted(false);
      window.history.pushState({}, '', `?planId=${planId}&day=${currentDay - 1}`);
    }
  };

  if (isLoading || !plan) {
    return (
      <SpiritualLayout>
        <div className="p-6 lg:p-8">
          <div className="max-w-3xl mx-auto">
            <Skeleton className="h-10 w-3/4 mb-4" />
            <Skeleton className="h-32 w-full mb-4" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </SpiritualLayout>
    );
  }

  const isDayCompleted = userProgress?.completed_days?.includes(currentDay);
  const isPlanCompleted = userProgress?.completed;

  return (
    <SpiritualLayout>
      {newAchievement && <AchievementToast achievement={newAchievement} onClose={() => {}} />}
      
      <div className="max-w-3xl mx-auto p-4 pb-20">
        {/* Header */}
        <div className="mb-6">
          <Link to={createPageUrl("DevotionalPlans")} className="text-sm text-slate-600 hover:text-slate-800 mb-2 inline-block">
            ← Voltar para Planos
          </Link>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">{plan.title}</h1>
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Dia {currentDay} de {plan.duration_days}</span>
            </div>
            <div className="flex-1">
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full transition-all"
                  style={{ width: `${(currentDay / plan.duration_days) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="outline"
            onClick={handlePrevDay}
            disabled={currentDay === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Anterior
          </Button>
          <span className="text-sm font-semibold text-slate-600">Dia {currentDay}</span>
          <Button
            variant="outline"
            onClick={handleNextDay}
            disabled={currentDay === plan.duration_days}
          >
            Próximo
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {/* Content */}
        {dayContent ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <Card className="border-0 shadow-md bg-gradient-to-br from-slate-700 to-slate-900 text-white">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-3">{dayContent.title}</h2>
                  <p className="text-base leading-relaxed mb-4 italic">
                    "{dayContent.bible_verse}"
                  </p>
                  <p className="text-sm text-slate-300 font-semibold">
                    {dayContent.bible_reference}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6"
            >
              <Card>
                <CardContent className="p-6">
                  <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                    {dayContent.content}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {dayContent.reflection_question && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-6"
              >
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-slate-800 mb-3">💭 Para Refletir</h3>
                    <p className="text-slate-700 mb-4">{dayContent.reflection_question}</p>
                    <Textarea
                      placeholder="Suas reflexões..."
                      value={reflectionText}
                      onChange={(e) => setReflectionText(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {dayContent.prayer && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <Card className="bg-slate-50">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-slate-800 mb-3">🙏 Oração</h3>
                    <p className="text-slate-700 leading-relaxed italic">
                      {dayContent.prayer}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-600">Conteúdo para este dia ainda não está disponível.</p>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          {!isDayCompleted && !completed ? (
            <Button
              onClick={handleComplete}
              disabled={completeDayMutation.isPending}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg"
            >
              {completeDayMutation.isPending ? 'Salvando...' : 'Marcar como Concluído'}
            </Button>
          ) : (
            <Card className="border-0 shadow-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white">
              <CardContent className="p-6 text-center">
                <Check className="w-12 h-12 mx-auto mb-3" />
                <h3 className="text-xl font-bold mb-2">Dia Concluído! 🎉</h3>
                {isPlanCompleted ? (
                  <p className="text-white/90">
                    Parabéns! Você completou todo o plano!
                  </p>
                ) : (
                  <p className="text-white/90">
                    Continue assim! Você está no dia {currentDay} de {plan.duration_days}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </SpiritualLayout>
  );
}