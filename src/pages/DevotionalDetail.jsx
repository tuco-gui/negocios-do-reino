import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import AchievementToast from "@/components/gamification/AchievementToast";
import { useAchievements } from "@/components/gamification/useAchievements";
import { 
  Heart, 
  BookOpen,
  Share2,
  MessageCircle,
  Check,
  Flame
} from "lucide-react";
import { createPageUrl } from "@/utils";

export default function DevotionalDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const devotionalId = urlParams.get('id');
  const queryClient = useQueryClient();

  const [user, setUser] = useState(null);
  const [selectedReflection, setSelectedReflection] = useState(null);
  const [reflectionText, setReflectionText] = useState('');
  const [completed, setCompleted] = useState(false);

  const { achievements, streak, newAchievement, recordReading } = useAchievements(user?.email);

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

  const { data: devotional, isLoading } = useQuery({
    queryKey: ['devotional', devotionalId],
    queryFn: async () => {
      const devotionals = await community.entities.Devotional.filter({ id: devotionalId });
      return devotionals[0];
    },
    enabled: !!devotionalId
  });

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: devotional?.title,
        text: `${devotional?.bible_verse} - ${devotional?.bible_reference}`,
        url: window.location.href
      });
    }
  };

  const handleComplete = async () => {
    if(!user){community.auth.redirectToLogin(window.location.href);return;}
    setCompleted(true);
    // Registrar leitura e atualizar streak/conquistas
    if (user?.email) {
      await recordReading('devotional');
    }
  };

  const reflectionOptions = [
    "Vou aplicar isso hoje",
    "Preciso refletir mais",
    "Isso transformou minha perspectiva",
    "Vou compartilhar com alguém"
  ];

  if (isLoading) {
    return (
      <SpiritualLayout>
        <div className="p-6 lg:p-8">
          <div className="max-w-3xl mx-auto">
            <Skeleton className="h-10 w-3/4 mb-4" />
            <Skeleton className="h-32 w-full mb-4" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </SpiritualLayout>
    );
  }

  if (!devotional) {
    return (
      <SpiritualLayout>
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <Heart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-600 mb-2">Devocional não encontrado</h2>
            <Link to={createPageUrl("SpiritualHome")}>
              <Button variant="outline">Voltar para Início Espiritual</Button>
            </Link>
          </div>
        </div>
      </SpiritualLayout>
    );
  }

  return (
    <SpiritualLayout>
      {newAchievement && <AchievementToast achievement={newAchievement} onClose={() => {}} />}
      <div className="max-w-3xl mx-auto p-4 pb-20">
        {/* Header com título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-slate-800 mb-2">
            {devotional.title}
          </h1>
        </motion.div>

        {/* Seção 1: ESCRITURAS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-800">ESCRITURAS</h2>
          </div>
          <Card className="border-0 shadow-md bg-gradient-to-br from-slate-700 to-slate-900 text-white">
            <CardContent className="p-6">
              <p className="text-base leading-relaxed mb-4 italic">
                "{devotional.bible_verse}"
              </p>
              <p className="text-sm text-slate-300 font-semibold">
                {devotional.bible_reference}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Seção 2: DEVOCIONAL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-rose-600" />
            <h2 className="text-lg font-bold text-slate-800">DEVOCIONAL</h2>
          </div>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {devotional.content}
              </p>
              {devotional.reflection && (
                <p className="text-slate-700 leading-relaxed whitespace-pre-line mt-4 pt-4 border-t">
                  {devotional.reflection}
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Seção 3: REFLETIR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <MessageCircle className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-800">REFLETIR</h2>
          </div>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <p className="text-slate-700 mb-4">
                Como esta mensagem se aplica à sua vida hoje?
              </p>
              <div className="space-y-2 mb-4">
                {reflectionOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedReflection(option)}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                      selectedReflection === option
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {selectedReflection === option && (
                        <Check className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <Textarea
                placeholder="Escreva suas próprias reflexões aqui..."
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                className="min-h-[100px]"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Seção 4: ORAÇÃO */}
        {devotional.prayer && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🙏</span>
              <h2 className="text-lg font-bold text-slate-800">ORAÇÃO</h2>
            </div>
            <Card className="border-0 shadow-sm bg-slate-50">
              <CardContent className="p-6">
                <p className="text-slate-700 leading-relaxed italic whitespace-pre-line">
                  {devotional.prayer}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Seção 5: COMPARTILHAR SUA FÉ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <Share2 className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-bold text-slate-800">COMPARTILHAR SUA FÉ</h2>
          </div>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <p className="text-slate-700 mb-4">
                Compartilhe esta mensagem com alguém que precisa ouvir hoje
              </p>
              <div className="flex gap-3 flex-wrap">
                <Button
                  variant="outline"
                  onClick={handleShare}
                  className="flex-1"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartilhar
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                >
                  WhatsApp
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                >
                  Instagram
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Botões finais */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          {!completed ? (
            <Button
              onClick={handleComplete}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg"
            >
              Marcar como Concluído
            </Button>
          ) : (
            <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white">
              <CardContent className="p-6 text-center">
                <Flame className="w-12 h-12 mx-auto mb-3" />
                <h3 className="text-xl font-bold mb-2">Parabéns! 🎉</h3>
                <p className="text-white/90 mb-4">
                  Você mantém uma ofensiva de <span className="font-bold text-2xl">{streak?.current_streak || 1} {streak?.current_streak === 1 ? 'dia' : 'dias'}</span>
                </p>
                {streak?.current_streak < 30 && (
                  <p className="text-sm text-white/80">
                    Continue assim para alcançar 30 dias!
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          <Button
            variant="outline"
            className="w-full"
          >
            <Heart className="w-4 h-4 mr-2" />
            Salvar no Perfil
          </Button>
        </motion.div>
      </div>
    </SpiritualLayout>
  );
}