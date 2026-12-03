import React from 'react';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Flame, 
  BookOpen, 
  Calendar, 
  Trophy,
  TrendingUp,
  Target
} from "lucide-react";
import { motion } from 'framer-motion';

export default function SpiritualJourney({ userEmail }) {
  const { data: streak } = useQuery({
    queryKey: ['streak', userEmail],
    queryFn: async () => {
      const streaks = await community.entities.UserReadingStreak.filter({ user_email: userEmail });
      return streaks[0] || { current_streak: 0, longest_streak: 0, total_days_read: 0 };
    },
    enabled: !!userEmail
  });

  const { data: achievements = [] } = useQuery({
    queryKey: ['achievements', userEmail],
    queryFn: () => community.entities.Achievement.filter({ user_email: userEmail }),
    enabled: !!userEmail
  });

  const { data: userPlans = [] } = useQuery({
    queryKey: ['userPlans', userEmail],
    queryFn: () => community.entities.UserPlanProgress.filter({ user_email: userEmail }),
    enabled: !!userEmail
  });

  const { data: bibleProgress } = useQuery({
    queryKey: ['bibleProgress', userEmail],
    queryFn: async () => {
      const progress = await community.entities.UserBibleProgress.filter({ user_email: userEmail });
      return progress[0] || { total_chapters_read: 0 };
    },
    enabled: !!userEmail
  });

  const activePlans = userPlans.filter(p => !p.completed).length;
  const completedPlans = userPlans.filter(p => p.completed).length;

  // Calcular próxima conquista
  const getNextAchievement = () => {
    const streakMilestones = [
      { value: 3, type: 'streak_3', name: '3 Dias de Sequência', icon: '🔥' },
      { value: 7, type: 'streak_7', name: '7 Dias de Sequência', icon: '⭐' },
      { value: 15, type: 'streak_15', name: '15 Dias de Sequência', icon: '💪' },
      { value: 30, type: 'streak_30', name: '30 Dias de Sequência', icon: '🏆' },
      { value: 60, type: 'streak_60', name: '60 Dias de Sequência', icon: '👑' },
      { value: 100, type: 'streak_100', name: '100 Dias de Sequência', icon: '🎖️' }
    ];

    const currentStreak = streak?.current_streak || 0;
    const hasAchievement = (type) => achievements.some(a => a.achievement_type === type);

    for (let milestone of streakMilestones) {
      if (currentStreak < milestone.value && !hasAchievement(milestone.type)) {
        return {
          ...milestone,
          progress: currentStreak,
          remaining: milestone.value - currentStreak
        };
      }
    }

    return null;
  };

  const nextAchievement = getNextAchievement();

  return (
    <Card className="border-0 shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-amber-600" />
          Sua Jornada Espiritual
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sequência Atual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Sequência Atual</p>
              <p className="text-4xl font-bold">{streak?.current_streak || 0}</p>
              <p className="text-sm opacity-90 mt-1">dias consecutivos</p>
            </div>
            <Flame className="w-16 h-16 opacity-80" />
          </div>
        </motion.div>

        {/* Próxima Conquista */}
        {nextAchievement && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Próxima Conquista
              </p>
              <span className="text-xs text-slate-500">
                {nextAchievement.remaining} dias restantes
              </span>
            </div>
            <div className="bg-slate-100 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{nextAchievement.icon}</span>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800">{nextAchievement.name}</p>
                  <p className="text-sm text-slate-600">
                    {nextAchievement.progress} de {nextAchievement.value} dias
                  </p>
                </div>
              </div>
              <Progress 
                value={(nextAchievement.progress / nextAchievement.value) * 100} 
                className="h-2"
              />
            </div>
          </div>
        )}

        {/* Estatísticas */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <BookOpen className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-900">{streak?.total_days_read || 0}</p>
            <p className="text-xs text-blue-700">Dias Lidos</p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <Calendar className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-900">{activePlans}</p>
            <p className="text-xs text-purple-700">Planos Ativos</p>
          </div>

          <div className="bg-green-50 rounded-lg p-4 text-center">
            <Trophy className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-900">{completedPlans}</p>
            <p className="text-xs text-green-700">Planos Concluídos</p>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 text-center">
            <BookOpen className="w-6 h-6 text-amber-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-amber-900">{bibleProgress?.total_chapters_read || 0}</p>
            <p className="text-xs text-amber-700">Capítulos Lidos</p>
          </div>
        </div>

        {/* Conquistas */}
        <div>
          <p className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            Conquistas Desbloqueadas
          </p>
          <div className="flex flex-wrap gap-2">
            {achievements.length > 0 ? (
              achievements.slice(0, 6).map((achievement) => (
                <Badge key={achievement.id} variant="secondary" className="text-xs">
                  {achievement.achievement_type.replace(/_/g, ' ')}
                </Badge>
              ))
            ) : (
              <p className="text-sm text-slate-500">Nenhuma conquista ainda. Continue lendo!</p>
            )}
            {achievements.length > 6 && (
              <Badge variant="outline" className="text-xs">
                +{achievements.length - 6} mais
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}