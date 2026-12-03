import React, { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Save, Plus, X, Upload, FileText } from "lucide-react";
import { createPageUrl } from "@/utils";

const categories = [
  { value: 'financas', label: 'Finanças' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'lideranca', label: 'Liderança' },
  { value: 'gestao', label: 'Gestão' },
  { value: 'fe_proposito', label: 'Fé & Propósito' },
  { value: 'vendas', label: 'Vendas' },
  { value: 'desenvolvimento_pessoal', label: 'Desenvolvimento Pessoal' },
  { value: 'relacionamentos', label: 'Relacionamentos' }
];

export default function CreateCourse() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    short_description: '',
    category: 'financas',
    type: 'video',
    difficulty_level: 'iniciante',
    thumbnail_url: '',
    attachment_url: '',
    attachment_name: '',
    is_free: false,
    is_published: false,
    what_you_learn: [],
    requirements: []
  });
  const [learnInput, setLearnInput] = useState('');
  const [reqInput, setReqInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
    };
    loadUser();
  }, []);

  const createMutation = useMutation({
    mutationFn: async (data) => {
      return await community.entities.Course.create({
        ...data,
        instructor_name: user.full_name,
        instructor_avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.full_name)}&background=random`
      });
    },
    onSuccess: () => {
      window.location.href = createPageUrl('MyCourses');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  const addItem = (field, input, setInput) => {
    if (input.trim() && !formData[field].includes(input.trim())) {
      setFormData({ ...formData, [field]: [...formData[field], input.trim()] });
      setInput('');
    }
  };

  const removeItem = (field, item) => {
    setFormData({ ...formData, [field]: formData[field].filter(i => i !== item) });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const result = await community.integrations.Core.UploadFile({ file });
      setFormData({ 
        ...formData, 
        attachment_url: result.file_url,
        attachment_name: file.name
      });
    } catch (error) {
      alert('Erro ao fazer upload: ' + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <a href={createPageUrl('MyCourses')} className="inline-flex items-center text-slate-600 hover:text-slate-800">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para Meus Cursos
        </a>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Criar Novo Curso</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Título *</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Categoria *</label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Descrição Curta *</label>
              <Input
                value={formData.short_description}
                onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                placeholder="Resumo para listagens"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Descrição Completa *</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={5}
                required
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Tipo</label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="video">Vídeo</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="mixed">Misto</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Dificuldade</label>
                <Select value={formData.difficulty_level} onValueChange={(value) => setFormData({ ...formData, difficulty_level: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="iniciante">Iniciante</SelectItem>
                    <SelectItem value="intermediario">Intermediário</SelectItem>
                    <SelectItem value="avancado">Avançado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  checked={formData.is_free}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_free: checked })}
                />
                <label className="text-sm font-medium text-slate-700">Curso Gratuito</label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">URL da Thumbnail</label>
              <Input
                value={formData.thumbnail_url}
                onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Material do Curso (PDF, Apostila, etc.)
              </label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center">
                {formData.attachment_url ? (
                  <div className="flex items-center justify-between bg-green-50 p-3 rounded">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium text-green-800">{formData.attachment_name}</span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setFormData({ ...formData, attachment_url: '', attachment_name: '' })}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx,.zip"
                      onChange={handleFileUpload}
                      disabled={isUploading}
                    />
                    <Upload className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                    <p className="text-sm text-slate-600">
                      {isUploading ? 'Enviando...' : 'Clique para fazer upload de material'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX, ZIP</p>
                  </label>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">O que o aluno vai aprender</label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={learnInput}
                  onChange={(e) => setLearnInput(e.target.value)}
                  placeholder="Ex: Como criar um plano de negócios"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('what_you_learn', learnInput, setLearnInput))}
                />
                <Button type="button" onClick={() => addItem('what_you_learn', learnInput, setLearnInput)} variant="outline" size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-2">
                {formData.what_you_learn.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                    <span className="flex-1 text-sm">{item}</span>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeItem('what_you_learn', item)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Pré-requisitos</label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={reqInput}
                  onChange={(e) => setReqInput(e.target.value)}
                  placeholder="Ex: Conhecimento básico de matemática"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('requirements', reqInput, setReqInput))}
                />
                <Button type="button" onClick={() => addItem('requirements', reqInput, setReqInput)} variant="outline" size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-2">
                {formData.requirements.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                    <span className="flex-1 text-sm">{item}</span>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeItem('requirements', item)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Importante:</strong> Seu curso será enviado para aprovação do administrador antes de ser publicado. Após aprovado, você poderá adicionar aulas.
              </p>
            </div>

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => window.location.href = createPageUrl('MyCourses')}>
                Cancelar
              </Button>
              <Button type="submit" className="bg-purple-500 hover:bg-purple-600" disabled={createMutation.isPending}>
                <Save className="w-4 h-4 mr-2" />
                {createMutation.isPending ? 'Salvando...' : 'Criar Curso'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}