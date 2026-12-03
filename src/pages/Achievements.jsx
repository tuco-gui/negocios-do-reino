import React, { useState, useEffect } from 'react';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import AchievementTooltip from "@/components/achievements/AchievementTooltip";
import { Flame, Trophy } from "lucide-react";

const achievementDetails = {
  first_devotional: { icon: "📖", title: "1ª Leitura", description: "Completou seu primeiro devocional" },
  first_bible_read: { icon: "📕", title: "Leitor da Bíblia", description: "Leu seu primeiro capítulo" },
  first_plan_start: { icon: "🎯", title: "Jornada Iniciada", description: "Começou seu primeiro plano" },
  first_plan_complete: { icon: "🏆", title: "Plano Completo", description: "Completou um plano inteiro" },
  streak_3: { icon: "🔥", title: "3 Dias", description: "3 dias consecutivos" },
  streak_7: { icon: "⭐", title: "Uma Semana", description: "7 dias de dedicação" },
  streak_15: { icon: "💎", title: "Quinzena", description: "15 dias consecutivos" },
  streak_30: { icon: "👑", title: "Mês Vitorioso", description: "30 dias de constância" },
  streak_60: { icon: "🌟", title: "Dois Meses", description: "60 dias de fidelidade" },
  streak_100: { icon: "🎖️", title: "100 Dias", description: "Centenário de dedicação" },
  plans_3: { icon: "📚", title: "3 Planos", description: "Completou 3 planos" },
  plans_5: { icon: "🎓", title: "5 Planos", description: "Completou 5 planos" },
  plans_10: { icon: "🏅", title: "10 Planos", description: "Completou 10 planos" },
  bible_chapters_10: { icon: "📖", title: "10 Capítulos", description: "Leu 10 capítulos únicos" },
  bible_chapters_50: { icon: "📚", title: "50 Capítulos", description: "Leu 50 capítulos únicos" },
  bible_chapters_100: { icon: "🎯", title: "100 Capítulos", description: "Leu 100 capítulos únicos" },
  first_annotation: { icon: "📝", title: "1ª Anotação", description: "Criou primeira anotação" },
  annotations_10: { icon: "📚", title: "10 Anotações", description: "Criou 10 anotações" },
  annotations_50: { icon: "🎓", title: "50 Anotações", description: "Mestre das Escrituras" },
  public_annotation: { icon: "🌍", title: "Compartilhando", description: "Primeira anotação pública" }
};

const allAchievementTypes = [
  'first_devotional', 'first_bible_read', 'first_plan_start', 'first_plan_complete',
  'streak_3', 'streak_7', 'streak_15', 'streak_30', 'streak_60', 'streak_100',
  'plans_3', 'plans_5', 'plans_10',
  'bible_chapters_10', 'bible_chapters_50', 'bible_chapters_100',
  'first_annotation', 'annotations_10', 'annotations_50', 'public_annotation'
];

export default function Achievements() {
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

  const { data: achievements = [] } = useQuery({
    queryKey: ['achievements', user?.email],
    queryFn: () => community.entities.Achievement.filter({ user_email: user?.email }),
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

  const unlockedTypes = achievements.map(a => a.achievement_type);
  const currentStreak = streak?.current_streak || 0;
  const longestStreak = streak?.longest_streak || 0;

  return (
    <SpiritualLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Suas Conquistas</h1>
        <p className="text-slate-600 mb-6">Continue sua jornada espiritual e desbloqueie novas medalhas</p>

        {/* Estatísticas de Streak */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="border-0 shadow-md bg-gradient-to-br from-orange-500 to-amber-500 text-white">
            <CardContent className="p-6 text-center">
              <Flame className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">{currentStreak}</div>
              <div className="text-sm opacity-90">Ofensiva Atual</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md bg-gradient-to-br from-blue-500 to-purple-500 text-white">
            <CardContent className="p-6 text-center">
              <Trophy className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">{longestStreak}</div>
              <div className="text-sm opacity-90">Maior Ofensiva</div>
            </CardContent>
          </Card>
        </div>

        {/* Conquistas */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-800">Medalhas</h2>
            <Badge variant="outline">
              {unlockedTypes.length} de {allAchievementTypes.length}
            </Badge>
          </div>
          <Progress value={(unlockedTypes.length / allAchievementTypes.length) * 100} className="mb-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {allAchievementTypes.map((type, index) => {
            const unlocked = unlockedTypes.includes(type);
            const details = achievementDetails[type];
            
            return (
              <motion.div
                key={type}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <AchievementTooltip achievementType={type} unlocked={unlocked}>
                  <Card className={`relative overflow-hidden cursor-pointer transition-all hover:scale-105 ${!unlocked ? 'opacity-50 grayscale' : 'border-2 border-amber-200'}`}>
                    <CardContent className="p-6 text-center">
                      <div className="text-5xl mb-3">{details.icon}</div>
                      <h3 className="font-bold text-slate-800 mb-1">{details.title}</h3>
                      <p className="text-xs text-slate-500">{details.description}</p>
                      {unlocked && (
                        <Badge className="absolute top-2 right-2 bg-amber-500 text-white text-xs">
                          ✓
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                </AchievementTooltip>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SpiritualLayout>
  );
}