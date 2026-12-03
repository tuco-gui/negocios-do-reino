import React, { useState, useEffect, useRef } from 'react';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Send, 
  Search, 
  MessageCircle,
  ArrowLeft,
  Circle
} from "lucide-react";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function Chat() {
  const [user, setUser] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
    };
    loadUser();
  }, []);

  const { data: allUsers = [] } = useQuery({
    queryKey: ['allUsers'],
    queryFn: () => community.entities.User.list(),
    enabled: !!user
  });

  const { data: profiles = [] } = useQuery({
    queryKey: ['allProfiles'],
    queryFn: () => community.users.avatars(),
    enabled: !!user
  });

  const { data: messages = [] } = useQuery({
    queryKey: ['chatMessages', user?.email, selectedUser?.email],
    queryFn: async () => {
      if (!selectedUser) return [];
      const conversationId = getConversationId(user.email, selectedUser.email);
      return await community.entities.ChatMessage.filter({ conversation_id: conversationId }, 'created_date');
    },
    enabled: !!user && !!selectedUser,
    refetchInterval: 3000 // Atualiza a cada 3 segundos
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (messageData) => {
      return await community.entities.ChatMessage.create(messageData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['chatMessages']);
      setMessage('');
      scrollToBottom();
    }
  });

  const markAsReadMutation = useMutation({
    mutationFn: async (messageIds) => {
      const promises = messageIds.map(id => 
        community.entities.ChatMessage.update(id, { is_read: true })
      );
      await Promise.all(promises);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['chatMessages']);
    }
  });

  useEffect(() => {
    if (messages.length > 0 && selectedUser) {
      const unreadMessages = messages.filter(
        m => m.to_user_email === user?.email && !m.is_read
      );
      if (unreadMessages.length > 0) {
        markAsReadMutation.mutate(unreadMessages.map(m => m.id));
      }
    }
  }, [messages, selectedUser, user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getConversationId = (email1, email2) => {
    return [email1, email2].sort().join('_');
  };

  const handleSendMessage = () => {
    if (!message.trim() || !selectedUser) return;

    sendMessageMutation.mutate({
      from_user_email: user.email,
      to_user_email: selectedUser.email,
      message: message.trim(),
      conversation_id: getConversationId(user.email, selectedUser.email)
    });
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getUserProfile = (email) => {
    return profiles.find(p => p.user_email === email);
  };

  const getLastMessage = (userEmail) => {
    const conversationId = getConversationId(user?.email, userEmail);
    const userMessages = messages.filter(m => m.conversation_id === conversationId);
    return userMessages[userMessages.length - 1];
  };

  const getUnreadCount = (userEmail) => {
    const conversationId = getConversationId(user?.email, userEmail);
    return messages.filter(
      m => m.conversation_id === conversationId && 
           m.to_user_email === user?.email && 
           !m.is_read
    ).length;
  };

  const otherUsers = allUsers.filter(u => u.email !== user?.email);
  const filteredUsers = otherUsers.filter(u =>
    u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-screen bg-slate-50 flex">
      {/* Sidebar - Lista de usuários */}
      <div className={`${selectedUser ? 'hidden lg:flex' : 'flex'} flex-col w-full lg:w-80 bg-white border-r`}>
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-slate-800 mb-3">Mensagens</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Buscar usuário..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="divide-y">
            {filteredUsers.map((u) => {
              const profile = getUserProfile(u.email);
              const lastMsg = getLastMessage(u.email);
              const unreadCount = getUnreadCount(u.email);

              return (
                <button
                  key={u.email}
                  onClick={() => setSelectedUser(u)}
                  className={`w-full p-4 flex items-center gap-3 hover:bg-slate-50 transition-colors ${
                    selectedUser?.email === u.email ? 'bg-amber-50' : ''
                  }`}
                >
                  <div className="relative">
                    <img
                      src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.full_name)}&background=random`}
                      alt={u.full_name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <Circle className="absolute bottom-0 right-0 w-3 h-3 fill-green-500 text-green-500" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-slate-800 truncate">{u.full_name}</p>
                      {lastMsg && (
                        <span className="text-xs text-slate-400">
                          {format(new Date(lastMsg.created_date), 'HH:mm')}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-500 truncate">
                        {lastMsg?.message || 'Nenhuma mensagem ainda'}
                      </p>
                      {unreadCount > 0 && (
                        <Badge className="bg-amber-500 text-white ml-2">{unreadCount}</Badge>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Área de conversa */}
      <div className="flex-1 flex flex-col">
        {selectedUser ? (
          <>
            {/* Header da conversa */}
            <div className="p-4 bg-white border-b flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSelectedUser(null)}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <img
                src={getUserProfile(selectedUser.email)?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedUser.full_name)}&background=random`}
                alt={selectedUser.full_name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-slate-800">{selectedUser.full_name}</p>
                <p className="text-sm text-green-500">Online</p>
              </div>
            </div>

            {/* Mensagens */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg) => {
                  const isMe = msg.from_user_email === user?.email;
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] ${isMe ? 'order-2' : 'order-1'}`}>
                        <div className={`p-3 rounded-lg ${
                          isMe 
                            ? 'bg-amber-500 text-white' 
                            : 'bg-slate-100 text-slate-800'
                        }`}>
                          <p className="text-sm">{msg.message}</p>
                        </div>
                        <p className={`text-xs text-slate-400 mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                          {format(new Date(msg.created_date), "HH:mm", { locale: ptBR })}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input de mensagem */}
            <div className="p-4 bg-white border-t">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                className="flex gap-2"
              >
                <Input
                  placeholder="Digite sua mensagem..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  type="submit" 
                  disabled={!message.trim() || sendMessageMutation.isPending}
                  className="bg-amber-500 hover:bg-amber-600"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-600 mb-2">
                Selecione uma conversa
              </h3>
              <p className="text-slate-400">
                Escolha um usuário para começar a conversar
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}