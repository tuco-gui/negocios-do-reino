import React, { useState, useEffect } from 'react';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Search,
  Crown,
  Shield,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Mail
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AdminUsers() {
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [editFormData, setEditFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    membership_type: 'free'
  });
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
      
      // Redirect if not admin
      if (userData.role !== 'admin') {
        window.location.href = '/Dashboard';
      }
    };
    loadUser();
  }, []);

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['allUsers'],
    queryFn: () => community.entities.User.list(),
  });

  const { data: profiles = [] } = useQuery({
    queryKey: ['allProfiles'],
    queryFn: () => community.entities.UserProfile.list(),
  });

  const togglePremiumMutation = useMutation({
    mutationFn: async ({ profileId, currentType }) => {
      const newType = currentType === 'premium' ? 'free' : 'premium';
      return await community.entities.UserProfile.update(profileId, {
        membership_type: newType
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['allProfiles']);
    }
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (userId) => {
      await community.entities.User.delete(userId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['allUsers']);
    }
  });

  const updateUserMutation = useMutation({
    mutationFn: async ({ userId, profileId, userData, profileData }) => {
      if (userData) {
        await community.entities.User.update(userId, userData);
      }
      if (profileId && profileData) {
        await community.entities.UserProfile.update(profileId, profileData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['allUsers']);
      queryClient.invalidateQueries(['allProfiles']);
      setEditingUser(null);
    }
  });

  const handleEditUser = (u) => {
    const profile = getUserProfile(u.email);
    setEditingUser(u);
    setEditFormData({
      full_name: u.full_name,
      email: u.email,
      phone: profile?.phone || '',
      membership_type: profile?.membership_type || 'free'
    });
  };

  const handleSaveUser = async () => {
    const profile = getUserProfile(editingUser.email);
    
    if (!profile) {
      await community.entities.UserProfile.create({
        user_email: editingUser.email,
        phone: editFormData.phone,
        membership_type: editingUser.role === 'admin' ? 'premium' : editFormData.membership_type
      });
    }
    
    updateUserMutation.mutate({
      userId: editingUser.id,
      profileId: profile?.id,
      userData: {
        full_name: editFormData.full_name,
        email: editFormData.email
      },
      profileData: profile ? {
        phone: editFormData.phone,
        membership_type: editingUser.role === 'admin' ? 'premium' : editFormData.membership_type
      } : null
    });
  };

  const getUserProfile = (email) => {
    return profiles.find(p => p.user_email === email);
  };

  const filteredUsers = users.filter(u => 
    u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const premiumCount = profiles.filter(p => p.membership_type === 'premium').length;
  const freeCount = profiles.filter(p => p.membership_type === 'free' || !p.membership_type).length;

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
                Gerenciar Usuários
              </h1>
              <p className="text-slate-500">Administre os membros da plataforma</p>
            </motion.div>
            <Button 
              onClick={() => {
                const email = window.prompt('E-mail do novo membro'); if (email) community.users.invite(email).then(()=>alert('Convite enviado.')).catch(e=>alert(e.message));
              }}
              className="bg-green-500 hover:bg-green-600"
            >
              <Mail className="w-4 h-4 mr-2" />
              Convidar Usuário
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-slate-800">{users.length}</p>
              <p className="text-sm text-slate-500">Total de Usuários</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">{premiumCount}</p>
              <p className="text-sm text-slate-500">Premium</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-slate-600">{freeCount}</p>
              <p className="text-sm text-slate-500">Free</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Users Table */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Plano</TableHead>
                  <TableHead>Função</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((u) => {
                  const profile = getUserProfile(u.email);
                  const isPremium = profile?.membership_type === 'premium';

                  return (
                    <TableRow key={u.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img 
                            src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.full_name)}&background=random`}
                            alt={u.full_name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <span className="font-medium text-slate-800">{u.full_name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-600">{u.email}</TableCell>
                      <TableCell>
                        {u.role === 'admin' ? (
                          <Badge className="bg-orange-100 text-orange-700">
                            <Crown className="w-3 h-3 mr-1" />
                            Premium
                          </Badge>
                        ) : isPremium ? (
                          <Badge className="bg-orange-100 text-orange-700">
                            <Crown className="w-3 h-3 mr-1" />
                            Premium
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Free</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {u.role === 'admin' ? (
                          <Badge className="bg-red-100 text-red-700">
                            <Shield className="w-3 h-3 mr-1" />
                            Admin
                          </Badge>
                        ) : (
                          <Badge variant="outline">Membro</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditUser(u)}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Editar
                          </Button>

                          {u.role !== 'admin' && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                if (confirm(`Deseja excluir o usuário ${u.full_name}?`)) {
                                  deleteUserMutation.mutate(u.id);
                                }
                              }}
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit User Dialog */}
        <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Editar Usuário</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Nome Completo</Label>
                <Input
                  value={editFormData.full_name}
                  onChange={(e) => setEditFormData({ ...editFormData, full_name: e.target.value })}
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={editFormData.email}
                  onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                />
              </div>
              <div>
                <Label>Telefone</Label>
                <Input
                  value={editFormData.phone}
                  onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                  placeholder="(00) 00000-0000"
                />
              </div>
              {editingUser?.role !== 'admin' && (
                <div>
                  <Label>Plano</Label>
                  <Select 
                    value={editFormData.membership_type} 
                    onValueChange={(value) => setEditFormData({ ...editFormData, membership_type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="free">Free</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              {editingUser?.role === 'admin' && (
                <p className="text-sm text-slate-500">
                  Administradores são sempre premium
                </p>
              )}
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setEditingUser(null)}>
                  Cancelar
                </Button>
                <Button onClick={handleSaveUser} disabled={updateUserMutation.isPending}>
                  Salvar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
    </ProtectedRoute>
  );
}