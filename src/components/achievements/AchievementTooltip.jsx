import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";

const achievementDetails = {
  first_devotional: { 
    icon: "📖", 
    title: "Primeiro Devocional", 
    description: "Leia seu primeiro devocional para desbloquear" 
  },
  first_bible_read: { 
    icon: "📕", 
    title: "Primeira Leitura Bíblica", 
    description: "Leia um capítulo da Bíblia pela primeira vez" 
  },
  first_plan_start: { 
    icon: "🎯", 
    title: "Primeiro Plano Iniciado", 
    description: "Comece seu primeiro plano devocional" 
  },
  first_plan_complete: { 
    icon: "✅", 
    title: "Primeiro Plano Completo", 
    description: "Complete todos os dias de um plano devocional" 
  },
  streak_3: { 
    icon: "🔥", 
    title: "Sequência 3 Dias", 
    description: "Mantenha a leitura por 3 dias consecutivos" 
  },
  streak_7: { 
    icon: "⭐", 
    title: "Sequência 7 Dias", 
    description: "Mantenha a leitura por 7 dias consecutivos" 
  },
  streak_15: { 
    icon: "💪", 
    title: "Sequência 15 Dias", 
    description: "Mantenha a leitura por 15 dias consecutivos" 
  },
  streak_30: { 
    icon: "🏆", 
    title: "Sequência 30 Dias", 
    description: "Mantenha a leitura por 30 dias consecutivos" 
  },
  streak_60: { 
    icon: "👑", 
    title: "Sequência 60 Dias", 
    description: "Mantenha a leitura por 60 dias consecutivos" 
  },
  streak_100: { 
    icon: "🎖️", 
    title: "Sequência 100 Dias", 
    description: "Mantenha a leitura por 100 dias consecutivos" 
  },
  plans_3: { 
    icon: "📚", 
    title: "3 Planos Completos", 
    description: "Complete 3 planos devocionais diferentes" 
  },
  plans_5: { 
    icon: "🎓", 
    title: "5 Planos Completos", 
    description: "Complete 5 planos devocionais diferentes" 
  },
  plans_10: { 
    icon: "🏅", 
    title: "10 Planos Completos", 
    description: "Complete 10 planos devocionais diferentes" 
  },
  bible_chapters_10: { 
    icon: "📖", 
    title: "10 Capítulos Lidos", 
    description: "Leia 10 capítulos únicos da Bíblia" 
  },
  bible_chapters_50: { 
    icon: "📚", 
    title: "50 Capítulos Lidos", 
    description: "Leia 50 capítulos únicos da Bíblia" 
  },
  bible_chapters_100: { 
    icon: "🎯", 
    title: "100 Capítulos Lidos", 
    description: "Leia 100 capítulos únicos da Bíblia" 
  },
  first_annotation: { 
    icon: "📝", 
    title: "Primeira Anotação", 
    description: "Crie sua primeira anotação bíblica" 
  },
  annotations_10: { 
    icon: "📚", 
    title: "10 Anotações", 
    description: "Crie 10 anotações bíblicas" 
  },
  annotations_50: { 
    icon: "🎓", 
    title: "50 Anotações", 
    description: "Crie 50 anotações bíblicas - Mestre das Escrituras!" 
  },
  public_annotation: { 
    icon: "🌍", 
    title: "Compartilhando Sabedoria", 
    description: "Crie sua primeira anotação pública" 
  }
};

export default function AchievementTooltip({ achievementType, unlocked, children }) {
  const details = achievementDetails[achievementType] || {
    icon: "🏆",
    title: achievementType,
    description: "Conquista especial"
  };

  if (unlocked) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            {children}
          </TooltipTrigger>
          <TooltipContent className="bg-slate-800 text-white border-0">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{details.icon}</span>
              <div>
                <p className="font-semibold">{details.title}</p>
                <p className="text-xs text-slate-300">Desbloqueada!</p>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          {children}
        </TooltipTrigger>
        <TooltipContent className="bg-slate-800 text-white border-0 max-w-[200px]">
          <div className="flex items-start gap-2">
            <Lock className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-400" />
            <div>
              <p className="font-semibold text-sm mb-1">{details.title}</p>
              <p className="text-xs text-slate-300">{details.description}</p>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}