import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Flame, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function StreakWidget({ streak }) {
  if (!streak) return null;

  const currentStreak = streak.current_streak || 0;
  const longestStreak = streak.longest_streak || 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Flame className="w-6 h-6" />
              <h3 className="font-bold text-lg">Sua Ofensiva</h3>
            </div>
            <TrendingUp className="w-5 h-5 opacity-70" />
          </div>
          
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-5xl font-bold">{currentStreak}</span>
            <span className="text-lg opacity-90">{currentStreak === 1 ? 'dia' : 'dias'}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm opacity-90">
            <span>Maior sequência: {longestStreak} dias</span>
            {currentStreak < longestStreak && (
              <span>Faltam {longestStreak - currentStreak} para igualar</span>
            )}
            {currentStreak === longestStreak && currentStreak > 0 && (
              <span className="font-semibold">🏆 Novo recorde!</span>
            )}
          </div>

          {currentStreak >= 7 && (
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-sm text-center opacity-90">
                Você está incrível! Continue assim 💪
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}