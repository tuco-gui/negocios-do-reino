import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community, supabase } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MessageSquare, 
  ArrowLeft,
  Pin,
  Lock,
  Eye,
  Send,
  Edit,
  Trash2
} from "lucide-react";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function ForumTopic() {
  const urlParams = new URLSearchParams(window.location.search);
  const topicId = urlParams.get('id');
  
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [replyContent, setReplyContent] = useState('');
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

  const { data: topic } = useQuery({
    queryKey: ['topic', topicId],
    queryFn: async () => {
      const topics = await community.entities.ForumTopic.filter({ id: topicId });
      const topic = topics[0];
      
      // Increment view count
      if (topic) {
        await supabase.rpc('record_forum_view',{topic_id:topic.id});
      }
      
      return topic;
    },
    enabled: !!topicId
  });

  const { data: forum } = useQuery({
    queryKey: ['forum', topic?.forum_id],
    queryFn: async () => {
      const forums = await community.entities.Forum.filter({ id: topic.forum_id });
      return forums[0];
    },
    enabled: !!topic?.forum_id
  });

  const { data: messages = [], isLoading: messagesLoading } = useQuery({
    queryKey: ['forumMessages', topicId],
    queryFn: () => community.entities.ForumMessage.filter({ topic_id: topicId }, 'created_date'),
    enabled: !!topicId
  });

  const replyMutation = useMutation({
    mutationFn: async () => {
      const message = await community.entities.ForumMessage.create({
        topic_id: topicId,
        forum_id: topic.forum_id,
        content: replyContent,
        author_email: user.email,
        author_name: user.full_name,
        author_avatar: userProfile?.avatar_url
      });

      // Update topic stats
      // reply stats maintained by database trigger

      return message;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['forumMessages', topicId]);
      queryClient.invalidateQueries(['topic', topicId]);
      setReplyContent('');
    }
  });

  const handleReply = () => {
    if (replyContent.trim() && !topic.is_locked) {
      replyMutation.mutate();
    }
  };

  if (!topic || !forum) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-600 mb-2">Tópico não encontrado</h2>
          <Link to={createPageUrl("Forums")}>
            <Button variant="outline">Voltar para Fóruns</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8 max-w-5xl mx-auto">
        {/* Back */}
        <Link 
          to={createPageUrl(`ForumTopics?forumId=${forum.id}`)} 
          className="inline-flex items-center text-slate-600 hover:text-slate-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para {forum.name}
        </Link>

        {/* Topic Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-0 shadow-lg mb-6">
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <img 
                  src={topic.author_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(topic.author_name)}&background=random`}
                  alt={topic.author_name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {topic.is_pinned && (
                      <Badge className="bg-orange-100 text-orange-700">
                        <Pin className="w-3 h-3 mr-1" />
                        Fixado
                      </Badge>
                    )}
                    {topic.is_locked && (
                      <Badge variant="secondary">
                        <Lock className="w-3 h-3 mr-1" />
                        Trancado
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-slate-800 mb-2">{topic.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span>Por <strong>{topic.author_name}</strong></span>
                    <span>•</span>
                    <span>{format(new Date(topic.created_date), "d 'de' MMMM 'às' HH:mm", { locale: ptBR })}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {topic.views_count || 0} visualizações
                    </span>
                  </div>
                </div>
              </div>

              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 whitespace-pre-line">{topic.content}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Messages */}
        <div className="space-y-4 mb-6">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-orange-500" />
            Respostas ({messages.length})
          </h2>

          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <img 
                      src={message.author_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(message.author_name)}&background=random`}
                      alt={message.author_name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <span className="font-medium text-slate-800">{message.author_name}</span>
                          {message.author_email === topic.author_email && (
                            <Badge variant="secondary" className="ml-2 text-xs">Autor</Badge>
                          )}
                          {user?.role === 'admin' && message.author_email === user.email && (
                            <Badge className="ml-2 text-xs bg-red-100 text-red-700">Admin</Badge>
                          )}
                        </div>
                        <span className="text-xs text-slate-400">
                          {format(new Date(message.created_date), "d/MM 'às' HH:mm", { locale: ptBR })}
                          {message.is_edited && " (editada)"}
                        </span>
                      </div>
                      <p className="text-slate-600 whitespace-pre-line">{message.content}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {messages.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border-2 border-dashed border-slate-200">
              <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Seja o primeiro a responder este tópico</p>
            </div>
          )}
        </div>

        {/* Reply Form */}
        {user ? (
          !topic.is_locked ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-800 mb-4">Sua Resposta</h3>
                <Textarea
                  placeholder="Escreva sua resposta..."
                  rows={4}
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  className="mb-4"
                />
                <div className="flex justify-end">
                  <Button 
                    className="bg-orange-500 hover:bg-orange-600"
                    onClick={handleReply}
                    disabled={replyMutation.isPending || !replyContent.trim()}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {replyMutation.isPending ? 'Enviando...' : 'Responder'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-0 shadow-sm bg-slate-100">
              <CardContent className="p-6 text-center">
                <Lock className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-600">Este tópico foi trancado e não aceita mais respostas.</p>
              </CardContent>
            </Card>
          )
        ) : (
          <Card className="border-0 shadow-lg bg-amber-50">
            <CardContent className="p-6 text-center">
              <MessageSquare className="w-12 h-12 text-amber-500 mx-auto mb-3" />
              <h3 className="font-semibold text-slate-800 mb-2">Faça login para participar</h3>
              <p className="text-slate-600 mb-4">Você precisa estar logado para responder tópicos</p>
              <Button 
                className="bg-orange-500 hover:bg-orange-600"
                onClick={() => community.auth.redirectToLogin(window.location.href)}
              >
                Fazer Login
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}