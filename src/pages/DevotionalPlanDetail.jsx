import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import { useAchievements } from "@/components/gamification/useAchievements";
import { Clock, BookOpen, Play } from "lucide-react";
import { createPageUrl } from "@/utils";

const categoryLabels = {
  amor: { label: "AMOR", color: "bg-rose-500" },
  cura: { label: "CURA", color: "bg-red-500" },
  esperanca: { label: "ESPERANÇA", color: "bg-purple-600" },
  ansiedade: { label: "ANSIEDADE", color: "bg-blue-500" },
  raiva: { label: "RAIVA", color: "bg-teal-600" },
  depressao: { label: "DEPRESSÃO", color: "bg-indigo-600" },
  fe: { label: "FÉ", color: "bg-amber-500" },
  proposito: { label: "PROPÓSITO", color: "bg-orange-500" },
  relacionamentos: { label: "RELACIONAMENTOS", color: "bg-pink-500" },
  trabalho: { label: "TRABALHO", color: "bg-slate-600" },
  prosperidade: { label: "PROSPERIDADE", color: "bg-emerald-500" }
};

export default function DevotionalPlanDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const planId = urlParams.get('id');
  const queryClient = useQueryClient();

  const [user, setUser] = useState(null);
  const { recordPlanStart } = useAchievements(user?.email);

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

  const { data: plan, isLoading } = useQuery({
    queryKey: ['devotionalPlan', planId],
    queryFn: async () => {
      const plans = await community.entities.DevotionalPlan.filter({ id: planId });
      return plans[0];
    },
    enabled: !!planId
  });

  const { data: userProgress } = useQuery({
    queryKey: ['userPlanProgress', user?.email, planId],
    queryFn: async () => {
      const progress = await community.entities.UserPlanProgress.filter({ 
        user_email: user?.email, 
        plan_id: planId 
      });
      return progress[0] || null;
    },
    enabled: !!user?.email && !!planId
  });

  const startPlanMutation = useMutation({
    mutationFn: async () => {
      return await community.entities.UserPlanProgress.create({
        user_email: user.email,
        plan_id: planId,
        current_day: 1,
        completed_days: [],
        started_at: new Date().toISOString()
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userPlanProgress'] });
      recordPlanStart();
    }
  });

  const handleStartPlan = () => {
    if(!user){community.auth.redirectToLogin(window.location.href);return;}
    startPlanMutation.mutate();
  };

  if (isLoading) {
    return (
      <SpiritualLayout>
        <div className="p-6 lg:p-8">
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-10 w-3/4 mb-4" />
            <Skeleton className="h-64 w-full mb-4" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </SpiritualLayout>
    );
  }

  if (!plan) {
    return (
      <SpiritualLayout>
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-600 mb-2">Plano não encontrado</h2>
            <Link to={createPageUrl("DevotionalPlans")}>
              <Button variant="outline">Voltar para Planos</Button>
            </Link>
          </div>
        </div>
      </SpiritualLayout>
    );
  }

  const isEnrolled = !!userProgress;

  return (
    <SpiritualLayout>
      <div className="max-w-4xl mx-auto p-4 pb-20">
        {/* Cover Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="relative h-64 rounded-xl overflow-hidden">
            <img 
              src={plan.cover_image || "https://images.unsplash.com/photo-1501791330673-603d4fbf1504?w=800"}
              alt={plan.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <Badge className={categoryLabels[plan.category]?.color || "bg-slate-600"}>
                {categoryLabels[plan.category]?.label || plan.category}
              </Badge>
              <h1 className="text-3xl font-bold text-white mt-2 mb-2">
                {plan.title}
              </h1>
              <div className="flex items-center gap-4 text-white/90">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{plan.duration_days} dias</span>
                </div>
                {plan.author && (
                  <span className="text-sm">Por {plan.author}</span>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Description */}
        {plan.description && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-slate-800 mb-3">Sobre este Plano</h2>
                <p className="text-slate-600 leading-relaxed">{plan.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          {isEnrolled ? (
            <Link to={createPageUrl(`DevotionalPlanView?planId=${planId}&day=${userProgress.current_day}`)}>
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg">
                <Play className="w-5 h-5 mr-2" />
                Continuar Leitura - Dia {userProgress.current_day}
              </Button>
            </Link>
          ) : (
            <Button 
              onClick={handleStartPlan}
              disabled={startPlanMutation.isPending}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg"
            >
              {startPlanMutation.isPending ? 'Iniciando...' : 'Começar Plano'}
            </Button>
          )}
        </motion.div>

        {/* Days Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-bold text-slate-800 mb-4">O que você vai aprender</h2>
          <div className="space-y-3">
            {Array.from({ length: Math.min(plan.duration_days, 5) }, (_, i) => i + 1).map(day => (
              <Card key={day} className="border-0 shadow-sm">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                    {day}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-slate-800">Dia {day}</div>
                    <div className="text-xs text-slate-500">Leitura e reflexão diária</div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {plan.duration_days > 5 && (
              <div className="text-center text-sm text-slate-500 py-2">
                + {plan.duration_days - 5} dias restantes
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </SpiritualLayout>
  );
}