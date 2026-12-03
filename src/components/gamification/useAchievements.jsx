import { useState, useEffect } from 'react';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';

export function useAchievements(userEmail) {
  const [newAchievement, setNewAchievement] = useState(null);
  const queryClient = useQueryClient();

  // Buscar conquistas do usuário
  const { data: achievements = [] } = useQuery({
    queryKey: ['achievements', userEmail],
    queryFn: () => community.entities.Achievement.filter({ user_email: userEmail }),
    enabled: !!userEmail
  });

  // Buscar streak do usuário
  const { data: streakData } = useQuery({
    queryKey: ['streak', userEmail],
    queryFn: async () => {
      const streaks = await community.entities.UserReadingStreak.filter({ user_email: userEmail });
      return streaks[0] || null;
    },
    enabled: !!userEmail
  });

  // Mutation para criar conquista
  const unlockAchievementMutation = useMutation({
    mutationFn: (achievementType) => community.entities.Achievement.create({
      user_email: userEmail,
      achievement_type: achievementType,
      unlocked_at: new Date().toISOString()
    }),
    onSuccess: async (data) => {
      queryClient.invalidateQueries({ queryKey: ['achievements', userEmail] });
      setNewAchievement(data);
      setTimeout(() => setNewAchievement(null), 6000);
      
      // Enviar email de milestone para conquistas importantes
      const importantMilestones = [
        'streak_7', 'streak_15', 'streak_30', 'streak_60', 'streak_100',
        'first_plan_complete', 'plans_3', 
        'bible_chapters_50', 'bible_chapters_100',
        'annotations_50'
      ];
      
      if (importantMilestones.includes(data.achievement_type)) {
        try {
          await fetch('/api/functions/sendMilestoneEmail', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userEmail: userEmail,
              achievementType: data.achievement_type
            })
          });
        } catch (error) {
          console.error('Error sending milestone email:', error);
        }
      }
    }
  });

  // Mutation para atualizar streak
  const updateStreakMutation = useMutation({
    mutationFn: async () => {
      const today = format(new Date(), 'yyyy-MM-dd');
      
      if (!streakData) {
        // Criar primeiro streak
        return await community.entities.UserReadingStreak.create({
          user_email: userEmail,
          current_streak: 1,
          longest_streak: 1,
          last_read_date: today,
          total_days_read: 1
        });
      }

      const lastRead = streakData.last_read_date;
      const yesterday = format(new Date(Date.now() - 86400000), 'yyyy-MM-dd');
      
      let newStreak = streakData.current_streak;
      
      if (lastRead === today) {
        // Já leu hoje, não faz nada
        return streakData;
      } else if (lastRead === yesterday) {
        // Leu ontem, incrementa streak
        newStreak = streakData.current_streak + 1;
      } else {
        // Quebrou a sequência
        newStreak = 1;
      }

      const newLongest = Math.max(newStreak, streakData.longest_streak);

      return await community.entities.UserReadingStreak.update(streakData.id, {
        current_streak: newStreak,
        longest_streak: newLongest,
        last_read_date: today,
        total_days_read: streakData.total_days_read + 1
      });
    },
    onSuccess: (updatedStreak) => {
      queryClient.invalidateQueries({ queryKey: ['streak', userEmail] });
      
      // Verificar conquistas de streak
      const streak = updatedStreak.current_streak;
      const streakMilestones = [3, 7, 15, 30, 60, 100];
      
      streakMilestones.forEach(milestone => {
        const achievementType = `streak_${milestone}`;
        const hasAchievement = achievements.some(a => a.achievement_type === achievementType);
        
        if (streak >= milestone && !hasAchievement) {
          unlockAchievementMutation.mutate(achievementType);
        }
      });
    }
  });

  // Função para registrar leitura
  const recordReading = async (type = 'devotional') => {
    if (!userEmail) return;

    // Atualizar streak
    await updateStreakMutation.mutateAsync();

    // Verificar conquistas de "primeira vez"
    if (type === 'devotional' && !achievements.some(a => a.achievement_type === 'first_devotional')) {
      unlockAchievementMutation.mutate('first_devotional');
    }
    
    if (type === 'bible' && !achievements.some(a => a.achievement_type === 'first_bible_read')) {
      unlockAchievementMutation.mutate('first_bible_read');
    }
  };

  // Função para registrar início de plano
  const recordPlanStart = () => {
    if (!userEmail) return;
    if (!achievements.some(a => a.achievement_type === 'first_plan_start')) {
      unlockAchievementMutation.mutate('first_plan_start');
    }
  };

  // Função para registrar conclusão de plano
  const recordPlanComplete = async () => {
    if (!userEmail) return;
    if (!achievements.some(a => a.achievement_type === 'first_plan_complete')) {
      unlockAchievementMutation.mutate('first_plan_complete');
    }

    // Verificar conquistas de múltiplos planos (plans_3, plans_5, plans_10)
    const completedPlansCount = await community.entities.UserPlanProgress.filter({ 
      user_email: userEmail, 
      completed: true 
    }).then(plans => plans.length);

    const planMilestones = [
      { count: 3, type: 'plans_3' },
      { count: 5, type: 'plans_5' },
      { count: 10, type: 'plans_10' }
    ];

    planMilestones.forEach(({ count, type }) => {
      if (completedPlansCount >= count && !achievements.some(a => a.achievement_type === type)) {
        unlockAchievementMutation.mutate(type);
      }
    });
  };

  // Função para registrar leitura de capítulo da Bíblia
  const recordBibleChapter = async (bookAbbrev, chapterNumber) => {
    if (!userEmail) return;

    const chapterKey = `${bookAbbrev}-${chapterNumber}`;
    
    // Buscar ou criar progresso da Bíblia do usuário
    const progressList = await community.entities.UserBibleProgress.filter({ user_email: userEmail });
    let progress = progressList[0];

    if (!progress) {
      // Criar primeiro registro
      progress = await community.entities.UserBibleProgress.create({
        user_email: userEmail,
        chapters_read: [chapterKey],
        total_chapters_read: 1,
        last_chapter_read: chapterKey,
        last_read_at: new Date().toISOString()
      });
    } else if (!progress.chapters_read?.includes(chapterKey)) {
      // Atualizar com novo capítulo
      const newChaptersRead = [...(progress.chapters_read || []), chapterKey];
      await community.entities.UserBibleProgress.update(progress.id, {
        chapters_read: newChaptersRead,
        total_chapters_read: newChaptersRead.length,
        last_chapter_read: chapterKey,
        last_read_at: new Date().toISOString()
      });

      // Verificar conquistas de capítulos lidos
      const chapterMilestones = [
        { count: 10, type: 'bible_chapters_10' },
        { count: 50, type: 'bible_chapters_50' },
        { count: 100, type: 'bible_chapters_100' }
      ];

      chapterMilestones.forEach(({ count, type }) => {
        if (newChaptersRead.length >= count && !achievements.some(a => a.achievement_type === type)) {
          unlockAchievementMutation.mutate(type);
        }
      });
    }
  };

  // Função para registrar anotação
  const recordAnnotation = async (isPublic) => {
    if (!userEmail) return;
    
    // Primeira anotação
    if (!achievements.some(a => a.achievement_type === 'first_annotation')) {
      await unlockAchievementMutation.mutateAsync('first_annotation');
    }
    
    // Primeira anotação pública
    if (isPublic && !achievements.some(a => a.achievement_type === 'public_annotation')) {
      await unlockAchievementMutation.mutateAsync('public_annotation');
    }
    
    // Contar total de anotações
    const totalAnnotations = await community.entities.BibleAnnotation.filter({ 
      user_email: userEmail 
    }).then(annotations => annotations.length);
    
    // 10 anotações
    if (totalAnnotations >= 10 && !achievements.some(a => a.achievement_type === 'annotations_10')) {
      await unlockAchievementMutation.mutateAsync('annotations_10');
    }
    
    // 50 anotações
    if (totalAnnotations >= 50 && !achievements.some(a => a.achievement_type === 'annotations_50')) {
      await unlockAchievementMutation.mutateAsync('annotations_50');
    }
  };

  return {
    achievements,
    streak: streakData,
    newAchievement,
    recordReading,
    recordPlanStart,
    recordPlanComplete,
    recordBibleChapter,
    recordAnnotation,
    isLoading: updateStreakMutation.isPending || unlockAchievementMutation.isPending
  };
}