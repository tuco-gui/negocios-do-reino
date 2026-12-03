import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, BookOpen, User, Search, HandHeart, MessageSquareText } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { createPageUrl } from "@/utils";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import SpiritualHomeAchievements from "@/components/spiritual/SpiritualHomeAchievements";

export default function SpiritualHome() {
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

  // Buscar devocional de hoje (formato yyyy-MM-dd)
  const today = format(new Date(), 'yyyy-MM-dd');
  const { data: todayDevotional, isLoading: devotionalLoading } = useQuery({
    queryKey: ['todayDevotional', today],
    queryFn: async () => {
      const devotionals = await community.entities.Devotional.filter({ 
        publish_date: today,
        is_published: true 
      });
      return devotionals[0] || null;
    }
  });

  // Buscar planos em andamento do usuário
  const { data: userPlans = [], isLoading: plansLoading } = useQuery({
    queryKey: ['userPlans', user?.email],
    queryFn: () => community.entities.UserPlanProgress.filter({ 
      user_email: user?.email,
      completed: false 
    }),
    enabled: !!user?.email
  });

  // Buscar detalhes dos planos
  const { data: allPlans = [] } = useQuery({
    queryKey: ['devotionalPlans'],
    queryFn: () => community.entities.DevotionalPlan.list()
  });

  return (
    <SpiritualLayout showBackButton={false}>
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 mb-1">
              Olá, {user?.full_name?.split(' ')[0] || 'visitante'}
            </h1>
            <p className="text-slate-600 text-sm">
              {format(new Date(), "EEEE, d 'de' MMMM", { locale: ptBR })}
            </p>
          </div>
          <Link to={createPageUrl("Dashboard")}>
            <Button variant="ghost" size="icon" className="relative">
              {user ? (
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || 'Usuário')}&background=random`}
                  alt={user?.full_name || 'Usuário'}
                  className="w-8 h-8 rounded-full"
                />
              ) : (
                <User className="w-5 h-5" />
              )}
            </Button>
          </Link>
        </div>

        {/* Versículo do Dia / Devocional do Dia */}
        {devotionalLoading ? (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="overflow-hidden shadow-lg border-0">
              <CardContent className="p-6">
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-6 w-32 mb-4" />
                <Skeleton className="h-20 w-full mb-6" />
                <div className="flex items-center justify-between">
                  <div className="flex gap-4">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                  <Skeleton className="h-4 w-8" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : todayDevotional ? (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="overflow-hidden shadow-lg border-0 bg-gradient-to-br from-slate-700 to-slate-900 text-white">
              <Link to={createPageUrl(`DevotionalDetail?id=${todayDevotional.id}`)}>
                <CardContent className="p-6">
                  <p className="text-sm opacity-80 mb-2">Versículo do dia</p>
                  <h2 className="text-xl font-bold mb-4">{todayDevotional.bible_reference}</h2>
                  <p className="text-base leading-relaxed mb-6 italic">
                    "{todayDevotional.bible_verse?.substring(0, 150)}..."
                  </p>
                  <span className="text-sm font-medium">Ler devocional completo</span>
                </CardContent>
              </Link>
            </Card>
          </motion.div>
        ) : <Card className="mb-6 border-stone-200"><CardContent className="p-6"><h2 className="font-semibold text-slate-900 mb-2">Leitura e reflexão</h2><p className="text-slate-600 text-sm mb-4">Explore os devocionais disponíveis na biblioteca.</p><Link className="editorial-text-link" to="/SpiritualLibrary">Ver biblioteca</Link></CardContent></Card>}

        {/* Leitura Guiada (User Plans) */}
        {plansLoading ? (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Skeleton className="h-5 w-32 mb-3" />
            <Card className="bg-white border-0 shadow-sm">
              <CardContent className="p-4">
                <Skeleton className="h-5 w-48 mb-2" />
                <Skeleton className="h-4 w-24 mb-4" />
                <div className="flex items-center gap-3">
                  <Skeleton className="w-16 h-16 rounded-lg" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : userPlans.length > 0 ? (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <h2 className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center text-xs">0</span>
              Leitura Guiada
            </h2>
            <Card className="bg-white border-0 shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold text-slate-800 mb-2">Cultive uma rotina de reflexão</h3>
                <p className="text-sm text-slate-600 mb-2">▶ 2–5 minutos</p>
                <div className="flex items-center gap-3 mt-4">
                  <img 
                    src="https://images.unsplash.com/photo-1501791330673-603d4fbf1504?w=100"
                    alt="Leitura"
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <Link to="/DevotionalPlans" className="editorial-text-link">Ver planos</Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : null}

        {/* Oração Guiada */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h2 className="text-sm font-semibold text-slate-600 mb-3">Oração Guiada</h2>
          <Card className="bg-white border-0 shadow-sm">
            <CardContent className="p-4">
              <h3 className="font-bold text-slate-800 mb-2">Separe um tempo para Deus hoje.</h3>
              <p className="text-sm text-slate-600 mb-2">Um momento de reflexão</p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-16 h-16 rounded-lg bg-orange-200 flex items-center justify-center">
                  <HandHeart className="w-8 h-8 text-orange-800"/>
                </div>
                <Link to="/DevotionalPlans" className="editorial-text-link">Explorar planos de leitura</Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Medalhas (Gamification) */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-800">Medalhas</h2>
            <Link to={createPageUrl("Achievements")}>
              <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700">
                Ver todas
              </Button>
            </Link>
          </div>
          <SpiritualHomeAchievements userEmail={user?.email} />
        </motion.div>

        {/* Links Rápidos para Sub-seções */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link to={createPageUrl("Bible")}>
              <Card className="hover:shadow-lg transition-shadow border-0 bg-white border border-stone-200">
                <CardContent className="p-6 text-center">
                  <BookOpen className="w-8 h-8 text-orange-800 mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-800 text-sm">Bíblia</h3>
                </CardContent>
              </Card>
            </Link>
            <Link to={createPageUrl("DevotionalPlans")}>
              <Card className="hover:shadow-lg transition-shadow border-0 bg-white border border-stone-200">
                <CardContent className="p-6 text-center">
                  <Calendar className="w-8 h-8 text-orange-800 mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-800 text-sm">Planos</h3>
                </CardContent>
              </Card>
            </Link>
            <Link to={createPageUrl("SpiritualDiscover")}>
              <Card className="hover:shadow-lg transition-shadow border-0 bg-white border border-stone-200">
                <CardContent className="p-6 text-center">
                  <Search className="w-8 h-8 text-orange-800 mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-800 text-sm">Descobrir</h3>
                </CardContent>
              </Card>
            </Link><Link to="/PublicAnnotations"><Card className="bg-white border border-stone-200 hover:shadow-md"><CardContent className="p-6 text-center"><MessageSquareText className="w-8 h-8 text-orange-800 mx-auto mb-2"/><h3 className="font-semibold text-slate-800 text-sm">Anotações públicas</h3></CardContent></Card></Link>
          </div>
        </motion.div>
      </div>
    </SpiritualLayout>
  );
}