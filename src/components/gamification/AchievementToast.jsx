import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, X } from "lucide-react";
import confetti from 'canvas-confetti';

const achievementData = {
  first_devotional: { icon: "📖", title: "Primeira Leitura", description: "Completou seu primeiro devocional" },
  first_bible_read: { icon: "📕", title: "Leitor da Bíblia", description: "Leu seu primeiro capítulo da Bíblia" },
  first_plan_start: { icon: "🎯", title: "Jornada Iniciada", description: "Começou seu primeiro plano" },
  first_plan_complete: { icon: "🏆", title: "Plano Completo", description: "Completou seu primeiro plano!" },
  streak_3: { icon: "🔥", title: "3 Dias de Fogo!", description: "Manteve 3 dias consecutivos" },
  streak_7: { icon: "⭐", title: "Uma Semana!", description: "7 dias de dedicação" },
  streak_15: { icon: "💎", title: "Quinzena Vitoriosa", description: "15 dias consecutivos" },
  streak_30: { icon: "👑", title: "Mês de Vitórias", description: "30 dias de constância!" },
  streak_60: { icon: "🌟", title: "Dois Meses!", description: "60 dias de fidelidade" },
  streak_100: { icon: "🎖️", title: "100 Dias!", description: "Centenário de dedicação" },
  plans_3: { icon: "📚", title: "3 Planos Completos", description: "Completou 3 planos devocionais" },
  plans_5: { icon: "🎯", title: "5 Planos Completos", description: "Completou 5 planos devocionais" },
  plans_10: { icon: "🏅", title: "10 Planos Completos", description: "Completou 10 planos devocionais" },
  bible_chapters_10: { icon: "📖", title: "10 Capítulos Lidos", description: "Leu 10 capítulos da Bíblia" },
  bible_chapters_50: { icon: "📕", title: "50 Capítulos Lidos", description: "Leu 50 capítulos da Bíblia" },
  bible_chapters_100: { icon: "📚", title: "100 Capítulos Lidos", description: "Leu 100 capítulos da Bíblia" },
  first_annotation: { icon: "📝", title: "Primeira Anotação", description: "Criou sua primeira anotação bíblica" },
  annotations_10: { icon: "📚", title: "Estudante Dedicado", description: "Criou 10 anotações bíblicas" },
  annotations_50: { icon: "🎓", title: "Mestre das Escrituras", description: "Criou 50 anotações bíblicas" },
  public_annotation: { icon: "🌍", title: "Compartilhando Sabedoria", description: "Criou sua primeira anotação pública" }
};

export default function AchievementToast({ achievement, onClose }) {
  const [visible, setVisible] = useState(true);
  const data = achievementData[achievement?.achievement_type] || { icon: "🏅", title: "Conquista!", description: "Você desbloqueou uma medalha" };

  useEffect(() => {
    // Confetti ao aparecer
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Auto-fechar após 5 segundos
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.8 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] max-w-md w-full px-4"
        >
          <Card className="border-2 border-amber-400 bg-gradient-to-br from-amber-50 to-orange-50 shadow-2xl">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-3xl flex-shrink-0">
                  {data.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className="w-4 h-4 text-amber-600" />
                    <span className="text-xs font-semibold text-amber-600 uppercase tracking-wide">Nova Conquista!</span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg mb-1">{data.title}</h3>
                  <p className="text-sm text-slate-600">{data.description}</p>
                </div>
                <button 
                  onClick={handleClose}
                  className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}