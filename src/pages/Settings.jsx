import React, { useState, useEffect } from 'react';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Settings as SettingsIcon, 
  Bell,
  Shield,
  LogOut,
  Save,
  Loader2,
  CheckCircle,
  Mail,
  MessageSquare,
  Eye,
  EyeOff,
  Crown,
  Trash2
} from "lucide-react";
import { createPageUrl } from "@/utils";
import { Link } from 'react-router-dom';

export default function Settings() {
  const [user, setUser] = useState(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
    };
    loadUser();
  }, []);

  const { data: userProfile } = useQuery({
    queryKey: ['userProfile', user?.email],
    queryFn: async () => {
      const profiles = await community.entities.UserProfile.filter({ user_email: user?.email });
      return profiles[0] || null;
    },
    enabled: !!user?.email
  });

  const [settings, setSettings] = useState({
    notification_email: true,
    notification_whatsapp: false,
    privacy_show_phone: true,
    privacy_show_email: false
  });

  useEffect(() => {
    if (userProfile) {
      setSettings({
        notification_email: userProfile.notification_email ?? true,
        notification_whatsapp: userProfile.notification_whatsapp ?? false,
        privacy_show_phone: userProfile.privacy_show_phone ?? true,
        privacy_show_email: userProfile.privacy_show_email ?? false
      });
    }
  }, [userProfile]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (userProfile) {
        return await community.entities.UserProfile.update(userProfile.id, settings);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['userProfile', user?.email]);
    }
  });

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleLogout = async () => {
    await community.auth.logout();
  };

  const isPremium = userProfile?.membership_type === 'premium';

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8 max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            Configurações
          </h1>
          <p className="text-slate-500">
            Gerencie suas preferências e privacidade
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-amber-500" />
                  Seu Plano
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-800">
                      {isPremium ? 'Plano Premium' : 'Plano Gratuito'}
                    </p>
                    <p className="text-sm text-slate-500">
                      {isPremium 
                        ? 'Você tem acesso a todos os recursos' 
                        : 'Faça upgrade para ter acesso completo'
                      }
                    </p>
                  </div>
                  {!isPremium && (
                    <Link to={createPageUrl("Plans")}>
                      <Button className="bg-amber-500 hover:bg-amber-600">
                        <Crown className="w-4 h-4 mr-2" />
                        Fazer Upgrade
                      </Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-amber-500" />
                  Notificações
                </CardTitle>
                <CardDescription>
                  Escolha como deseja receber atualizações
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="font-medium text-slate-800">E-mail</p>
                      <p className="text-sm text-slate-500">Receba novidades por e-mail</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.notification_email}
                    onCheckedChange={(checked) => handleChange('notification_email', checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="font-medium text-slate-800">WhatsApp</p>
                      <p className="text-sm text-slate-500">Receba atualizações no WhatsApp</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.notification_whatsapp}
                    onCheckedChange={(checked) => handleChange('notification_whatsapp', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-amber-500" />
                  Privacidade
                </CardTitle>
                <CardDescription>
                  Controle o que outros membros podem ver
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Eye className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="font-medium text-slate-800">Mostrar telefone no perfil</p>
                      <p className="text-sm text-slate-500">Outros membros podem ver seu telefone</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.privacy_show_phone}
                    onCheckedChange={(checked) => handleChange('privacy_show_phone', checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="font-medium text-slate-800">Mostrar e-mail no perfil</p>
                      <p className="text-sm text-slate-500">Outros membros podem ver seu e-mail</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.privacy_show_email}
                    onCheckedChange={(checked) => handleChange('privacy_show_email', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Button
              onClick={() => saveMutation.mutate()}
              disabled={saveMutation.isPending || !userProfile}
              className="w-full bg-amber-500 hover:bg-amber-600"
              size="lg"
            >
              {saveMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Salvando...
                </>
              ) : saveMutation.isSuccess ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Salvo!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Salvar Configurações
                </>
              )}
            </Button>
          </motion.div>

          {/* Danger Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-0 shadow-sm border-l-4 border-l-red-500">
              <CardHeader>
                <CardTitle className="text-red-600">Zona de Perigo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full text-red-600 border-red-200 hover:bg-red-50"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair da Conta
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}