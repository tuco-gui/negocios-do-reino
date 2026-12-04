import React, { useState } from 'react';
import { community } from '@/api/communityClient';
import { useMutation } from '@tanstack/react-query';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, CheckCircle } from "lucide-react";

export default function EbookDownloadModal({ 
  isOpen, 
  onClose, 
  user, 
  articleId, 
  articleTitle,
  ebookUrl,
  ebookName 
}) {
  const [formData, setFormData] = useState({
    name: user?.full_name || '',
    email: user?.email || '',
    phone: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const leadMutation = useMutation({
    mutationFn: async (data) => {
      await community.entities.EbookLead.create({
        article_id: articleId,
        article_title: articleTitle,
        user_email: data.email,
        user_name: data.name,
        user_phone: data.phone || '',
        is_registered_user: !!user,
        ebook_name: ebookName
      });
    },
    onSuccess: () => {
      setIsSuccess(true);
      // Download the ebook
      window.open(ebookUrl, '_blank');
      
      // Close modal after 2 seconds
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
      }, 2000);
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (user) {
      // User is logged in, just register and download
      await leadMutation.mutateAsync({
        name: user.full_name,
        email: user.email,
        phone: formData.phone
      });
    } else {
      // Guest user, collect data
      await leadMutation.mutateAsync(formData);
    }
  };

  if (isSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Download Iniciado!
            </h3>
            <p className="text-slate-600">
              Seu e-book está sendo baixado. Boa leitura!
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Baixe seu E-book Gratuito</DialogTitle>
          <DialogDescription>
            {user 
              ? 'Confirme o download do e-book' 
              : 'Preencha os dados abaixo para receber seu e-book gratuitamente'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {!user && (
            <>
              <div>
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Seu nome"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">E-mail *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="seu@email.com"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone">Telefone (WhatsApp)</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(00) 00000-0000"
                />
              </div>
            </>
          )}

          {user && (
            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="text-sm text-slate-600 mb-2">
                Você está logado como:
              </p>
              <p className="font-semibold text-slate-800">{user.full_name}</p>
              <p className="text-sm text-slate-600">{user.email}</p>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full bg-orange-500 hover:bg-orange-600 text-white"
            disabled={leadMutation.isPending}
          >
            <Download className="w-5 h-5 mr-2" />
            {leadMutation.isPending ? 'Processando...' : 'Baixar E-book Grátis'}
          </Button>

          <p className="text-xs text-slate-500 text-center">
            Ao baixar, você concorda em receber conteúdos exclusivos da Aliança Empreendedora
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}