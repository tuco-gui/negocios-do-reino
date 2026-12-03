import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import { Card } from "@/components/ui/card";
import AchievementTooltip from "@/components/achievements/AchievementTooltip";

const featuredAchievements = [
  { type: 'first_devotional', icon: '📖', label: '1ª Leitura' },
  { type: 'streak_7', icon: '🔥', label: '7 Dias' },
  { type: 'streak_30', icon: '⭐', label: '30 Dias' }
];

export default function SpiritualHomeAchievements({ userEmail }) {
  const { data: achievements = [] } = useQuery({
    queryKey: ['achievements', userEmail],
    queryFn: () => community.entities.Achievement.filter({ user_email: userEmail }),
    enabled: !!userEmail
  });

  const unlockedTypes = achievements.map(a => a.achievement_type);

  return (
    <div className="grid grid-cols-3 gap-3">
      {featuredAchievements.map(achievement => {
        const unlocked = unlockedTypes.includes(achievement.type);
        
        return (
          <AchievementTooltip key={achievement.type} achievementType={achievement.type} unlocked={unlocked}>
            <Card 
              className={`flex flex-col items-center justify-center p-4 bg-white border-0 shadow-sm cursor-pointer transition-transform hover:scale-105 ${
                !unlocked ? 'opacity-50 grayscale' : ''
              }`}
            >
              <div className="text-4xl mb-2">{achievement.icon}</div>
              <p className="text-xs font-semibold text-slate-700 text-center">{achievement.label}</p>
            </Card>
          </AchievementTooltip>
        );
      })}
    </div>
  );
}