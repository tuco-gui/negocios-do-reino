import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, BookOpen, Clock } from "lucide-react";
import { createPageUrl } from "@/utils";
import SpiritualLayout from "@/components/layout/SpiritualLayout";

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

export default function DevotionalPlans() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('discover');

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

  const { data: allPlans = [] } = useQuery({
    queryKey: ['devotionalPlans'],
    queryFn: () => community.entities.DevotionalPlan.filter({ is_published: true }, '-order')
  });

  const { data: userProgress = [] } = useQuery({
    queryKey: ['userPlansProgress', user?.email],
    queryFn: () => community.entities.UserPlanProgress.filter({ user_email: user?.email }),
    enabled: !!user?.email
  });

  const myPlans = userProgress.filter(p => !p.completed);
  const completedPlans = userProgress.filter(p => p.completed);

  return (
    <SpiritualLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-6">Planos de Devocionais</h1>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl">
              <TabsTrigger value="myPlans">Meus Planos</TabsTrigger>
              <TabsTrigger value="discover">Encontrar</TabsTrigger>
              <TabsTrigger value="saved">Salvos</TabsTrigger>
              <TabsTrigger value="completed">Concluídos</TabsTrigger>
            </TabsList>

            {/* Meus Planos */}
            <TabsContent value="myPlans" className="mt-6">
              {myPlans.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-600 mb-2">
                    Você ainda não tem planos ativos
                  </h3>
                  <p className="text-slate-500 mb-6">
                    Explore e escolha um plano para começar sua jornada
                  </p>
                  <Button 
                    onClick={() => setActiveTab('discover')}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    Encontrar Planos
                  </Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myPlans.map((progress) => {
                    const plan = allPlans.find(p => p.id === progress.plan_id);
                    if (!plan) return null;
                    
                    return (
                      <motion.div
                        key={progress.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <Link to={createPageUrl(`DevotionalPlanView?planId=${plan.id}&day=${progress.current_day}`)}>
                          <Card className="hover:shadow-xl transition-all overflow-hidden">
                            <div className="relative h-48">
                              <img 
                                src={plan.cover_image || "https://images.unsplash.com/photo-1501791330673-603d4fbf1504?w=600"}
                                alt={plan.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <CardContent className="p-4">
                              <h3 className="font-bold text-slate-800 mb-2">{plan.title}</h3>
                              <div className="text-sm text-slate-600 mb-2">
                                Dia {progress.current_day} de {plan.duration_days}
                              </div>
                              <div className="w-full bg-slate-200 rounded-full h-2">
                                <div 
                                  className="bg-orange-500 h-2 rounded-full transition-all"
                                  style={{ width: `${(progress.current_day / plan.duration_days) * 100}%` }}
                                />
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            {/* Encontrar Planos */}
            <TabsContent value="discover" className="mt-6">
              {/* Categories - Mais proeminente */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Categorias</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {Object.entries(categoryLabels).map(([key, { label, color }]) => (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <Button 
                        variant="outline"
                        className={`w-full h-16 text-white font-semibold ${color} hover:opacity-90 border-0`}
                      >
                        {label}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Featured Plan */}
              {allPlans.filter(p => p.is_featured)[0] && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8"
                >
                  <h2 className="text-xl font-bold text-slate-800 mb-4">Plano em Destaque</h2>
                  <Card className="overflow-hidden hover:shadow-xl transition-all">
                    <Link to={createPageUrl(`DevotionalPlanDetail?id=${allPlans.filter(p => p.is_featured)[0].id}`)}>
                      <div className="relative h-48">
                        <img 
                          src={allPlans.filter(p => p.is_featured)[0].cover_image}
                          alt={allPlans.filter(p => p.is_featured)[0].title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <Badge className="bg-orange-500 text-white mb-2">Em Destaque</Badge>
                          <h2 className="text-xl font-bold text-white mb-1">
                            {allPlans.filter(p => p.is_featured)[0].title}
                          </h2>
                          <p className="text-white/90 text-sm">
                            {allPlans.filter(p => p.is_featured)[0].duration_days} dias
                          </p>
                        </div>
                      </div>
                    </Link>
                  </Card>
                </motion.div>
              )}

              {/* All Plans */}
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Todos os Planos</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {allPlans.map((plan) => (
                    <motion.div
                      key={plan.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <Link to={createPageUrl(`DevotionalPlanDetail?id=${plan.id}`)}>
                        <Card className="hover:shadow-xl transition-all overflow-hidden h-full">
                          <div className="relative h-48">
                            <img 
                              src={plan.cover_image || "https://images.unsplash.com/photo-1501791330673-603d4fbf1504?w=600"}
                              alt={plan.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-4 left-4">
                              <Badge className={categoryLabels[plan.category]?.color || "bg-slate-600"}>
                                {categoryLabels[plan.category]?.label || plan.category}
                              </Badge>
                            </div>
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-bold text-slate-800 mb-2 line-clamp-2">{plan.title}</h3>
                            <div className="flex items-center text-sm text-slate-600">
                              <Clock className="w-4 h-4 mr-1" />
                              {plan.duration_days} dias
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Salvos */}
            <TabsContent value="saved" className="mt-6">
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-600">
                  Nenhum plano salvo ainda
                </h3>
              </div>
            </TabsContent>

            {/* Concluídos */}
            <TabsContent value="completed" className="mt-6">
              {completedPlans.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-600">
                    Nenhum plano concluído ainda
                  </h3>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {completedPlans.map((progress) => {
                    const plan = allPlans.find(p => p.id === progress.plan_id);
                    if (!plan) return null;
                    
                    return (
                      <Card key={progress.id} className="overflow-hidden">
                        <div className="relative h-48">
                          <img 
                            src={plan.cover_image}
                            alt={plan.title}
                            className="w-full h-full object-cover opacity-75"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Badge className="bg-green-500 text-white text-lg px-4 py-2">
                              ✓ Concluído
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-bold text-slate-800">{plan.title}</h3>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </SpiritualLayout>
  );
}