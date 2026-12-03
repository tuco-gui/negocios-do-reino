import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Mail, CheckCircle, ExternalLink } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const segmentLabels = {
  tecnologia: "Tecnologia",
  saude: "Saúde",
  educacao: "Educação",
  alimentacao: "Alimentação",
  servicos: "Serviços",
  comercio: "Comércio",
  industria: "Indústria",
  agronegocio: "Agronegócio",
  financeiro: "Financeiro",
  comunicacao: "Comunicação",
  construcao: "Construção",
  transporte: "Transporte",
  beleza: "Beleza",
  moda: "Moda",
  entretenimento: "Entretenimento",
  consultoria: "Consultoria",
  juridico: "Jurídico",
  contabilidade: "Contabilidade",
  marketing: "Marketing",
  outros: "Outros"
};

export default function BusinessCard({ business, onClick }) {
  const handleWhatsApp = (e) => {
    e.stopPropagation();
    const phone = business.whatsapp?.replace(/\D/g, '');
    window.open(`https://wa.me/55${phone}?text=Olá! Encontrei sua empresa na Aliança Sobrenatural.`, '_blank');
  };

  const handleEmail = (e) => {
    e.stopPropagation();
    if (business.email) {
      window.location.href = `mailto:${business.email}`;
    }
  };

  const handleLocation = (e) => {
    e.stopPropagation();
    if (business.address) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address + ', ' + business.city + ', ' + business.state)}`, '_blank');
    }
  };

  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:shadow-xl border-2 border-transparent hover:border-orange-500/20"
      onClick={onClick}
    >
      <CardContent className="p-0">
        {/* Header with Logo and Info */}
        <div className="p-5 bg-gradient-to-br from-slate-50 to-white">
          <div className="flex items-start gap-4">
            {/* Logo */}
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shadow-md flex-shrink-0 border-2 border-orange-200">
              <img 
                src={business.logo_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(business.name)}&background=f97316&color=fff&size=128`}
                alt={business.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-bold text-lg text-slate-800 line-clamp-1 group-hover:text-orange-600 transition-colors">
                  {business.name}
                </h3>
              </div>
              
              <p className="text-sm text-slate-600 mb-2">
                {segmentLabels[business.segment]}
              </p>

              {business.is_verified && (
                <Badge className="bg-blue-500 text-white border-0">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Validada
                </Badge>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-4">
            <Button 
              className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold h-11"
              onClick={handleWhatsApp}
            >
              <FaWhatsapp className="w-5 h-5 mr-2" />
              WhatsApp
            </Button>
            
            {business.address && (
              <Button 
                variant="outline" 
                className="border-orange-500 text-orange-600 hover:bg-orange-50"
                onClick={handleLocation}
              >
                <MapPin className="w-4 h-4" />
              </Button>
            )}
            
            {business.email && (
              <Button 
                variant="outline"
                className="border-slate-300 text-slate-600 hover:bg-slate-50"
                onClick={handleEmail}
              >
                <Mail className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Cover Image or Photos */}
        {(business.cover_url || (business.photos && business.photos.length > 0)) && (
          <div className="relative h-48 overflow-hidden bg-slate-200">
            <img 
              src={business.cover_url || business.photos?.[0]?.url || ''} 
              alt={business.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Description */}
        {business.description && (
          <div className="p-5 border-t">
            <p className="text-sm text-slate-600 line-clamp-2">
              {business.description}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}