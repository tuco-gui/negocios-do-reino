import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Save, Sparkles } from "lucide-react";
import { createPageUrl } from "@/utils";

const categories = [
  { value: 'fe', label: 'Fé' },
  { value: 'trabalho', label: 'Trabalho' },
  { value: 'familia', label: 'Família' },
  { value: 'proposito', label: 'Propósito' },
  { value: 'gratidao', label: 'Gratidão' },
  { value: 'perseveranca', label: 'Perseverança' },
  { value: 'sabedoria', label: 'Sabedoria' },
  { value: 'prosperidade', label: 'Prosperidade' }
];

export default function CreateDevotional() {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: '',
    bible_verse: '',
    bible_reference: '',
    reflection: '',
    prayer: '',
    publish_date: new Date().toISOString().split('T')[0],
    category: 'fe'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const createMutation = useMutation({
    mutationFn: (data) => community.entities.Devotional.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-devotionals']);
      window.location.href = createPageUrl('AdminDevotionals');
    }
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const prompt = `Crie um devocional diário completo voltado para empreendedores cristãos.
      
Data: ${formData.publish_date}
Categoria: ${categories.find(c => c.value === formData.category)?.label}

Gere um JSON com a seguinte estrutura:
{
  "title": "Título inspirador e motivacional",
  "bible_verse": "Versículo bíblico completo relevante para empreendedores",
  "bible_reference": "Referência (ex: Provérbios 16:3)",
  "content": "Reflexão profunda de 2-3 parágrafos conectando o versículo com o contexto de empreendedorismo, negócios e propósito",
  "reflection": "Aplicação prática: Como aplicar esse ensinamento no dia a dia dos negócios",
  "prayer": "Oração poderosa para empreendedores",
  "image_prompt": "Descrição detalhada em inglês para gerar uma imagem inspiradora relacionada ao tema (ex: professional business person praying, modern office with bible, entrepreneurship and faith concept)"
}

Seja profundo, inspirador e prático. Use linguagem moderna e relevante.`;

      const result = await community.integrations.Core.InvokeLLM({
        prompt: prompt,
        response_json_schema: {
          type: "object",
          properties: {
            title: { type: "string" },
            bible_verse: { type: "string" },
            bible_reference: { type: "string" },
            content: { type: "string" },
            reflection: { type: "string" },
            prayer: { type: "string" },
            image_prompt: { type: "string" }
          }
        }
      });

      // Gerar imagem automaticamente
      setIsGeneratingImage(true);
      const imageResult = await community.integrations.Core.GenerateImage({
        prompt: result.image_prompt
      });

      setFormData({
        ...formData,
        ...result,
        image_url: imageResult.url
      });
    } catch (error) {
      alert('Erro ao gerar devocional: ' + error.message);
    } finally {
      setIsGenerating(false);
      setIsGeneratingImage(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({
      ...formData,
      author_name: 'Aliança Empreendedora',
      is_published: true
    });
  };

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="mb-6">
          <a href={createPageUrl('AdminDevotionals')} className="inline-flex items-center text-slate-600 hover:text-slate-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Devocionais
          </a>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Novo Devocional</CardTitle>
              <Button 
                onClick={handleGenerate} 
                disabled={isGenerating}
                className="bg-purple-500 hover:bg-purple-600"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {isGenerating ? 'Gerando...' : 'Gerar com IA'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Data de Publicação *</label>
                  <Input
                    type="date"
                    value={formData.publish_date}
                    onChange={(e) => setFormData({ ...formData, publish_date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Categoria *</label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Título *</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">URL da Imagem *</label>
                <Input
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="https://..."
                  required
                />
                {formData.image_url && (
                  <div className="mt-2">
                    <img src={formData.image_url} alt="Preview" className="w-full h-48 object-cover rounded" />
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Versículo *</label>
                  <Textarea
                    value={formData.bible_verse}
                    onChange={(e) => setFormData({ ...formData, bible_verse: e.target.value })}
                    rows={3}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Referência *</label>
                  <Input
                    value={formData.bible_reference}
                    onChange={(e) => setFormData({ ...formData, bible_reference: e.target.value })}
                    placeholder="Ex: João 3:16"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Conteúdo/Reflexão *</label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={6}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Aplicação Prática</label>
                <Textarea
                  value={formData.reflection}
                  onChange={(e) => setFormData({ ...formData, reflection: e.target.value })}
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Oração</label>
                <Textarea
                  value={formData.prayer}
                  onChange={(e) => setFormData({ ...formData, prayer: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => window.location.href = createPageUrl('AdminDevotionals')}>
                  Cancelar
                </Button>
                <Button type="submit" className="bg-green-500 hover:bg-green-600" disabled={createMutation.isPending}>
                  <Save className="w-4 h-4 mr-2" />
                  {createMutation.isPending ? 'Criando...' : 'Criar Devocional'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}