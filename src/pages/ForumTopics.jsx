import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  Plus,
  ArrowLeft,
  Pin,
  Lock,
  Eye,
  MessageCircle,
  Search,
  TrendingUp
} from "lucide-react";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function ForumTopics() {
  const urlParams = new URLSearchParams(window.location.search);
  const forumId = urlParams.get('forumId');
  
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [showNewTopic, setShowNewTopic] = useState(false);
  const [newTopic, setNewTopic] = useState({ title: '', content: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const isAuthenticated = await community.auth.isAuthenticated();
        if (isAuthenticated) {
          const userData = await community.auth.me();
          setUser(userData);
          
          const profiles = await community.entities.UserProfile.filter({ user_email: userData.email });
          if (profiles.length > 0) {
            setUserProfile(profiles[0]);
          }
        }
      } catch (error) {
        console.error('Error loading user:', error);
      }
    };
    loadUser();
  }, []);

  const { data: forum } = useQuery({
    queryKey: ['forum', forumId],
    queryFn: async () => {
      const forums = await community.entities.Forum.filter({ id: forumId });
      return forums[0];
    },
    enabled: !!forumId
  });

  const { data: topics = [], isLoading } = useQuery({
    queryKey: ['forumTopics', forumId],
    queryFn: () => community.entities.ForumTopic.filter({ forum_id: forumId }, '-updated_date'),
    enabled: !!forumId
  });

  const createTopicMutation = useMutation({
    mutationFn: async (data) => {
      return await community.entities.ForumTopic.create({
        ...data,
        forum_id: forumId,
        author_email: user.email,
        author_name: user.full_name,
        author_avatar: userProfile?.avatar_url
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['forumTopics', forumId]);
      setShowNewTopic(false);
      setNewTopic({ title: '', content: '' });
    }
  });

  const handleCreateTopic = () => {
    if (newTopic.title.trim() && newTopic.content.trim()) {
      createTopicMutation.mutate(newTopic);
    }
  };

  const filteredTopics = topics.filter(topic => 
    topic.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    topic.content?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort: pinned first, then by last reply
  const sortedTopics = [...filteredTopics].sort((a, b) => {
    if (a.is_pinned && !b.is_pinned) return -1;
    if (!a.is_pinned && b.is_pinned) return 1;
    return new Date(b.last_reply_at || b.updated_date) - new Date(a.last_reply_at || a.updated_date);
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8">
        {/* Back */}
        <Link to={createPageUrl("Forums")} className="inline-flex items-center text-slate-600 hover:text-slate-800 mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para Fóruns
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
              {forum?.name}
            </h1>
            <p className="text-slate-500">{forum?.description}</p>
          </div>
          {user ? (
            <Button 
              className="bg-orange-500 hover:bg-orange-600"
              onClick={() => setShowNewTopic(!showNewTopic)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Novo Tópico
            </Button>
          ) : (
            <Button 
              className="bg-orange-500 hover:bg-orange-600"
              onClick={() => community.auth.redirectToLogin(window.location.href)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Entrar para Participar
            </Button>
          )}
        </div>

        {/* New Topic Form */}
        {showNewTopic && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-800 mb-4">Criar Novo Tópico</h3>
                <div className="space-y-4">
                  <Input
                    placeholder="Título do tópico"
                    value={newTopic.title}
                    onChange={(e) => setNewTopic(prev => ({ ...prev, title: e.target.value }))}
                  />
                  <Textarea
                    placeholder="Escreva sua mensagem..."
                    rows={6}
                    value={newTopic.content}
                    onChange={(e) => setNewTopic(prev => ({ ...prev, content: e.target.value }))}
                  />
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setShowNewTopic(false)}>
                      Cancelar
                    </Button>
                    <Button 
                      className="bg-orange-500 hover:bg-orange-600"
                      onClick={handleCreateTopic}
                      disabled={createTopicMutation.isPending || !newTopic.title.trim() || !newTopic.content.trim()}
                    >
                      Publicar Tópico
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar tópicos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Topics List */}
        <div className="space-y-3">
          {sortedTopics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <Link to={createPageUrl(`ForumTopic?id=${topic.id}`)}>
                <Card className="border-0 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <img 
                        src={topic.author_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(topic.author_name)}&background=random`}
                        alt={topic.author_name}
                        className="w-10 h-10 rounded-full object-cover"
                      />

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-2 mb-1">
                          {topic.is_pinned && <Pin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />}
                          {topic.is_locked && <Lock className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />}
                          <h3 className="font-semibold text-slate-800 group-hover:text-orange-600 transition-colors line-clamp-1">
                            {topic.title}
                          </h3>
                        </div>
                        
                        <p className="text-sm text-slate-500 line-clamp-2 mb-2">
                          {topic.content}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                          <span>Por {topic.author_name}</span>
                          <span>•</span>
                          <span>
                            {format(new Date(topic.created_date), "d 'de' MMMM", { locale: ptBR })}
                          </span>
                          {topic.last_reply_at && (
                            <>
                              <span>•</span>
                              <span>Última resposta por {topic.last_reply_by}</span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="hidden md:flex flex-col items-end gap-2 flex-shrink-0">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1 text-slate-500">
                            <MessageCircle className="w-4 h-4" />
                            {topic.replies_count || 0}
                          </span>
                          <span className="flex items-center gap-1 text-slate-500">
                            <Eye className="w-4 h-4" />
                            {topic.views_count || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}

          {sortedTopics.length === 0 && !isLoading && (
            <div className="text-center py-16">
              <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-600 mb-2">
                {searchTerm ? 'Nenhum tópico encontrado' : 'Seja o primeiro a criar um tópico'}
              </h3>
              <p className="text-slate-400 mb-6">
                {searchTerm ? 'Tente buscar por outro termo' : 'Compartilhe suas ideias e experiências com a comunidade'}
              </p>
              {!searchTerm && (
                <Button 
                  className="bg-orange-500 hover:bg-orange-600"
                  onClick={() => setShowNewTopic(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Primeiro Tópico
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}