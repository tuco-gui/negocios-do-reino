import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  MessageSquare, 
  Heart, 
  Briefcase,
  Pin,
  Lock,
  Eye,
  ArrowRight,
  TrendingUp
} from "lucide-react";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const forumIcons = {
  heart: Heart,
  briefcase: Briefcase,
  message: MessageSquare
};

const forumColors = {
  rose: "bg-rose-100 text-rose-600 border-rose-200",
  blue: "bg-blue-100 text-blue-600 border-blue-200",
  purple: "bg-purple-100 text-purple-600 border-purple-200"
};

export default function Forums() {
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

  const { data: forums = [], isLoading } = useQuery({
    queryKey: ['forums'],
    queryFn: () => community.entities.Forum.filter({ is_active: true }, 'order'),
  });

  const { data: allTopics = [] } = useQuery({
    queryKey: ['allTopics'],
    queryFn: () => community.entities.ForumTopic.list('-updated_date', 100),
  });

  const getForumTopics = (forumId) => {
    return allTopics.filter(t => t.forum_id === forumId);
  };

  const getLatestTopics = (forumId, limit = 3) => {
    return getForumTopics(forumId).slice(0, limit);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
              Fóruns da Comunidade
            </h1>
            <p className="text-slate-500">
              Conecte-se, compartilhe e aprenda com outros empreendedores cristãos
            </p>
          </motion.div>
        </div>

        {/* Forums List */}
        <div className="grid gap-6 max-w-5xl">
          {forums.map((forum, index) => {
            const Icon = forumIcons[forum.icon] || MessageSquare;
            const colorClass = forumColors[forum.color] || forumColors.blue;
            const topics = getForumTopics(forum.id);
            const latestTopics = getLatestTopics(forum.id);

            return (
              <motion.div
                key={forum.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-6">
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-2xl ${colorClass} border-2 flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-8 h-8" />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h2 className="text-xl font-bold text-slate-800 mb-1">{forum.name}</h2>
                            <p className="text-slate-500">{forum.description}</p>
                          </div>
                          <Link to={createPageUrl(`ForumTopics?forumId=${forum.id}`)}>
                            <Button className="bg-orange-500 hover:bg-orange-600">
                              <MessageSquare className="w-4 h-4 mr-2" />
                              Acessar
                            </Button>
                          </Link>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-6 text-sm text-slate-500 mb-4">
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-4 h-4" />
                            {topics.length} tópicos
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {topics.reduce((sum, t) => sum + (t.views_count || 0), 0)} visualizações
                          </span>
                        </div>

                        {/* Latest Topics Preview */}
                        {latestTopics.length > 0 && (
                          <div className="space-y-2 pt-4 border-t">
                            <p className="text-xs font-medium text-slate-400 uppercase">Últimos tópicos</p>
                            {latestTopics.map((topic) => (
                              <Link 
                                key={topic.id}
                                to={createPageUrl(`ForumTopic?id=${topic.id}`)}
                                className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors group"
                              >
                                <div className="flex items-center gap-2 flex-1 min-w-0">
                                  {topic.is_pinned && <Pin className="w-3 h-3 text-orange-500 flex-shrink-0" />}
                                  <span className="text-sm text-slate-700 truncate group-hover:text-orange-600">
                                    {topic.title}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-slate-400 flex-shrink-0">
                                  <span>{topic.replies_count || 0} respostas</span>
                                </div>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {forums.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-600 mb-2">Nenhum fórum disponível</h3>
            <p className="text-slate-400">Os fóruns estarão disponíveis em breve.</p>
          </div>
        )}
      </div>
    </div>
  );
}