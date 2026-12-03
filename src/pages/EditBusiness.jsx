import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { community } from '@/api/communityClient';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Save, Plus, X } from "lucide-react";
import { createPageUrl } from "@/utils";

const segments = [
  "tecnologia", "saude", "educacao", "alimentacao", "servicos", "comercio", 
  "industria", "agronegocio", "financeiro", "comunicacao", "construcao", 
  "transporte", "beleza", "moda", "entretenimento", "consultoria", 
  "juridico", "contabilidade", "marketing", "outros"
];

const states = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];

export default function EditBusiness() {
  const queryClient = useQueryClient();
  const urlParams = new URLSearchParams(window.location.search);
  const businessId = urlParams.get('id');
  const [formData, setFormData] = useState(null);
  const [serviceInput, setServiceInput] = useState('');
  const [tagInput, setTagInput] = useState('');

  const { data: business, isLoading } = useQuery({
    queryKey: ['business', businessId],
    queryFn: async () => {
      const businesses = await community.entities.Business.filter({ id: businessId });
      return businesses[0];
    },
    enabled: !!businessId
  });

  useEffect(() => {
    if (business) {
      setFormData({
        ...business,
        services: business.services || [],
        tags: business.tags || []
      });
    }
  }, [business]);

  const updateMutation = useMutation({
    mutationFn: (data) => community.entities.Business.update(businessId, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['business', businessId]);
      window.location.href = createPageUrl('AdminBusinesses');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate(formData);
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

  if (isLoading || !formData) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-slate-200 rounded w-64" />
          <div className="h-96 bg-slate-200 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <a href={createPageUrl('AdminBusinesses')} className="inline-flex items-center text-slate-600 hover:text-slate-800">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para Gerenciar Empresas
        </a>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Editar Empresa</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Nome *</label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Segmento *</label>
                <Select value={formData.segment} onValueChange={(value) => setFormData({ ...formData, segment: value })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {segments.map(seg => <SelectItem key={seg} value={seg}>{seg}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Descrição</label>
              <Textarea value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={4} />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Cidade *</label>
                <Input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Estado *</label>
                <Select value={formData.state} onValueChange={(value) => setFormData({ ...formData, state: value })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {states.map(st => <SelectItem key={st} value={st}>{st}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">WhatsApp *</label>
                <Input value={formData.whatsapp} onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })} required />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                <Input type="email" value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Website</label>
                <Input value={formData.website || ''} onChange={(e) => setFormData({ ...formData, website: e.target.value })} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Serviços/Produtos</label>
              <div className="flex gap-2 mb-2">
                <Input value={serviceInput} onChange={(e) => setServiceInput(e.target.value)} placeholder="Digite um serviço" onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('services', serviceInput, setServiceInput))} />
                <Button type="button" onClick={() => addItem('services', serviceInput, setServiceInput)} variant="outline" size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.services.map((service, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-sm flex items-center gap-2">
                    {service}
                    <button type="button" onClick={() => removeItem('services', service)} className="text-slate-500 hover:text-slate-700">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Tags</label>
              <div className="flex gap-2 mb-2">
                <Input value={tagInput} onChange={(e) => setTagInput(e.target.value)} placeholder="Digite uma tag" onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addItem('tags', tagInput, setTagInput))} />
                <Button type="button" onClick={() => addItem('tags', tagInput, setTagInput)} variant="outline" size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-sm flex items-center gap-2">
                    {tag}
                    <button type="button" onClick={() => removeItem('tags', tag)} className="text-slate-500 hover:text-slate-700">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => window.location.href = createPageUrl('AdminBusinesses')}>
                Cancelar
              </Button>
              <Button type="submit" className="bg-blue-500 hover:bg-blue-600" disabled={updateMutation.isPending}>
                <Save className="w-4 h-4 mr-2" />
                {updateMutation.isPending ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}