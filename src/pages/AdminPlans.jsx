import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Eye, EyeOff, Star, ArrowUp, ArrowDown, BookOpen, FileText } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export default function AdminPlans() {
  const queryClient = useQueryClient();
  const [showDialog, setShowDialog] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    price: 0,
    annual_price: 0,
    features: [],
    allowed_course_ids: [],
    allowed_article_ids: [],
    is_featured: false,
    show_on_home: false,
    show_on_plans_page: true,
    is_active: true,
    order: 0,
    badge_text: '',
    badge_color: '',
    cta_text: 'Assinar Agora'
  });
  const [featureInput, setFeatureInput] = useState('');

  const { data: plans = [], isLoading } = useQuery({
    queryKey: ['plans'],
    queryFn: () => community.entities.Plan.list('order')
  });

  const { data: allCourses = [] } = useQuery({
    queryKey: ['allCourses'],
    queryFn: () => community.entities.Course.list('-created_date', 200)
  });

  const { data: allArticles = [] } = useQuery({
    queryKey: ['allArticles'],
    queryFn: () => community.entities.Article.list('-created_date', 200)
  });

  const createMutation = useMutation({
    mutationFn: (data) => community.entities.Plan.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['plans']);
      resetForm();
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => community.entities.Plan.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['plans']);
      resetForm();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => community.entities.Plan.delete(id),
    onSuccess: () => queryClient.invalidateQueries(['plans'])
  });

  const resetForm = () => {
    setFormData({
      name: '',
      slug: '',
      description: '',
      price: 0,
      annual_price: 0,
      features: [],
      allowed_course_ids: [],
      allowed_article_ids: [],
      is_featured: false,
      show_on_home: false,
      show_on_plans_page: true,
      is_active: true,
      order: 0,
      badge_text: '',
      badge_color: '',
      cta_text: 'Assinar Agora'
    });
    setEditingPlan(null);
    setShowDialog(false);
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan);
    setFormData({ 
      ...plan, 
      features: plan.features || [],
      allowed_course_ids: plan.allowed_course_ids || [],
      allowed_article_ids: plan.allowed_article_ids || []
    });
    setShowDialog(true);
  };

  const toggleCourse = (courseId) => {
    setFormData(prev => ({
      ...prev,
      allowed_course_ids: prev.allowed_course_ids.includes(courseId)
        ? prev.allowed_course_ids.filter(id => id !== courseId)
        : [...prev.allowed_course_ids, courseId]
    }));
  };

  const toggleArticle = (articleId) => {
    setFormData(prev => ({
      ...prev,
      allowed_article_ids: prev.allowed_article_ids.includes(articleId)
        ? prev.allowed_article_ids.filter(id => id !== articleId)
        : [...prev.allowed_article_ids, articleId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingPlan) {
      updateMutation.mutate({ id: editingPlan.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const addFeature = () => {
    if (featureInput.trim() && !formData.features.includes(featureInput.trim())) {
      setFormData({ ...formData, features: [...formData.features, featureInput.trim()] });
      setFeatureInput('');
    }
  };

  const removeFeature = (feature) => {
    setFormData({ ...formData, features: formData.features.filter(f => f !== feature) });
  };

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Gerenciar Planos</h1>
            <p className="text-slate-600 mt-1">Configure os planos de assinatura</p>
          </div>
          <Button onClick={() => setShowDialog(true)} className="bg-purple-500 hover:bg-purple-600">
            <Plus className="w-5 h-5 mr-2" />
            Novo Plano
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Planos ({plans.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-slate-500">Carregando...</div>
            ) : plans.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <p>Nenhum plano cadastrado</p>
              </div>
            ) : (
              <div className="space-y-4">
                {plans.map((plan) => (
                  <div key={plan.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-slate-50">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-slate-800">{plan.name}</h3>
                        {plan.is_featured && <Badge className="bg-amber-500"><Star className="w-3 h-3 mr-1" />Destaque</Badge>}
                        {!plan.is_active && <Badge variant="secondary">Inativo</Badge>}
                        {plan.badge_text && <Badge style={{ backgroundColor: plan.badge_color }}>{plan.badge_text}</Badge>}
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{plan.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="font-semibold text-green-600">R$ {plan.price}/mês</span>
                        {plan.annual_price > 0 && <span className="text-slate-600">R$ {plan.annual_price}/ano</span>}
                        <span className="text-slate-500">{plan.features?.length || 0} recursos</span>
                      </div>
                      <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                        {plan.show_on_home && <span className="flex items-center gap-1"><Eye className="w-3 h-3" />Home</span>}
                        {plan.show_on_plans_page && <span className="flex items-center gap-1"><Eye className="w-3 h-3" />Planos</span>}
                        <span>Ordem: {plan.order}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(plan)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => {
                        if (confirm('Deseja excluir este plano?')) deleteMutation.mutate(plan.id);
                      }}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPlan ? 'Editar Plano' : 'Novo Plano'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome *</label>
                  <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Slug *</label>
                  <Input value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Descrição</label>
                <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Preço Mensal (R$) *</label>
                  <Input type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })} required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preço Anual (R$)</label>
                  <Input type="number" step="0.01" value={formData.annual_price} onChange={(e) => setFormData({ ...formData, annual_price: parseFloat(e.target.value) })} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Recursos/Benefícios</label>
                <div className="flex gap-2 mb-2">
                  <Input value={featureInput} onChange={(e) => setFeatureInput(e.target.value)} placeholder="Ex: Acesso a todos os cursos" onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())} />
                  <Button type="button" onClick={addFeature} variant="outline">Adicionar</Button>
                </div>
                <div className="space-y-2">
                  {formData.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                      <span className="flex-1 text-sm">{f}</span>
                      <Button type="button" variant="ghost" size="sm" onClick={() => removeFeature(f)}>×</Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Texto do Badge</label>
                  <Input value={formData.badge_text} onChange={(e) => setFormData({ ...formData, badge_text: e.target.value })} placeholder="Ex: Mais Popular" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Cor do Badge</label>
                  <Input value={formData.badge_color} onChange={(e) => setFormData({ ...formData, badge_color: e.target.value })} placeholder="Ex: #FF6B6B" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Texto do Botão CTA</label>
                <Input value={formData.cta_text} onChange={(e) => setFormData({ ...formData, cta_text: e.target.value })} />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Ordem de Exibição</label>
                <Input type="number" value={formData.order} onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })} />
              </div>

              <div>
                <Label className="text-base font-semibold mb-3 block">Conteúdo Permitido</Label>
                
                <div className="space-y-4">
                  {/* Cursos */}
                  <div>
                    <Label className="text-sm font-medium flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4" />
                      Cursos ({formData.allowed_course_ids.length} selecionados)
                    </Label>
                    <Card className="border max-h-48 overflow-y-auto">
                      <CardContent className="p-3 space-y-2">
                        {allCourses.map((course) => (
                          <div key={course.id} className="flex items-center gap-2">
                            <Checkbox
                              checked={formData.allowed_course_ids.includes(course.id)}
                              onCheckedChange={() => toggleCourse(course.id)}
                            />
                            <label className="text-sm text-slate-700 cursor-pointer flex-1" onClick={() => toggleCourse(course.id)}>
                              {course.title}
                            </label>
                          </div>
                        ))}
                        {allCourses.length === 0 && (
                          <p className="text-sm text-slate-400 text-center py-2">Nenhum curso cadastrado</p>
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  {/* Artigos */}
                  <div>
                    <Label className="text-sm font-medium flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4" />
                      Artigos ({formData.allowed_article_ids.length} selecionados)
                    </Label>
                    <Card className="border max-h-48 overflow-y-auto">
                      <CardContent className="p-3 space-y-2">
                        {allArticles.map((article) => (
                          <div key={article.id} className="flex items-center gap-2">
                            <Checkbox
                              checked={formData.allowed_article_ids.includes(article.id)}
                              onCheckedChange={() => toggleArticle(article.id)}
                            />
                            <label className="text-sm text-slate-700 cursor-pointer flex-1" onClick={() => toggleArticle(article.id)}>
                              {article.title}
                            </label>
                          </div>
                        ))}
                        {allArticles.length === 0 && (
                          <p className="text-sm text-slate-400 text-center py-2">Nenhum artigo cadastrado</p>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Switch checked={formData.is_active} onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })} />
                  <label className="text-sm font-medium">Plano Ativo</label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={formData.is_featured} onCheckedChange={(checked) => setFormData({ ...formData, is_featured: checked })} />
                  <label className="text-sm font-medium">Plano em Destaque</label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={formData.show_on_home} onCheckedChange={(checked) => setFormData({ ...formData, show_on_home: checked })} />
                  <label className="text-sm font-medium">Exibir na Home</label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={formData.show_on_plans_page} onCheckedChange={(checked) => setFormData({ ...formData, show_on_plans_page: checked })} />
                  <label className="text-sm font-medium">Exibir na Página de Planos</label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={resetForm}>Cancelar</Button>
                <Button type="submit" className="bg-purple-500 hover:bg-purple-600">
                  {editingPlan ? 'Salvar' : 'Criar Plano'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  );
}