import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock,
  Star,
  CheckCircle,
  ArrowLeft,
  MessageCircle,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  ExternalLink,
  Flag,
  Share2
} from "lucide-react";
import PageNavigation from "@/components/ui/PageNavigation";
import { createPageUrl } from "@/utils";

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

export default function BusinessDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const businessId = urlParams.get('id');

  const { data: business, isLoading } = useQuery({
    queryKey: ['business', businessId],
    queryFn: async () => {
      const businesses = await community.entities.Business.filter({ id: businessId });
      return businesses[0];
    },
    enabled: !!businessId
  });

  const { data: photos = [] } = useQuery({
    queryKey: ['businessPhotos', businessId],
    queryFn: () => community.entities.BusinessPhoto.filter({ business_id: businessId }, 'order'),
    enabled: !!businessId
  });

  const { data: testimonials = [] } = useQuery({
    queryKey: ['businessTestimonials', businessId],
    queryFn: () => community.entities.Testimonial.filter({ business_id: businessId, is_approved: true }, '-created_date'),
    enabled: !!businessId
  });

  const [selectedPhoto, setSelectedPhoto] = useState(0);

  const handleWhatsApp = () => {
    const phone = business?.whatsapp?.replace(/\D/g, '');
    window.open(`https://wa.me/55${phone}?text=Olá! Encontrei sua empresa na Conexão Sobrenatural.`, '_blank');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: business?.name,
        text: business?.description,
        url: window.location.href
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Skeleton className="h-80 rounded-xl mb-6" />
            <Skeleton className="h-8 w-3/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div>
            <Skeleton className="h-96 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-600 mb-2">Negócio não encontrado</h2>
          <Link to={createPageUrl("BusinessDirectory")}>
            <Button variant="outline">Voltar para o Catálogo</Button>
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [
    business.cover_url || business.logo_url,
    ...photos.map(p => p.url)
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8">
        <PageNavigation backTo="BusinessDirectory" backLabel="Voltar ao Catálogo" />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              {allImages.length > 0 ? (
                <>
                  <div className="aspect-video rounded-2xl overflow-hidden mb-3">
                    <img 
                      src={allImages[selectedPhoto]}
                      alt={business.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {allImages.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {allImages.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedPhoto(index)}
                          className={`w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                            selectedPhoto === index ? 'border-amber-500' : 'border-transparent'
                          }`}
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                  <div className="text-center text-slate-500">
                    <MapPin className="w-16 h-16 mx-auto mb-2 opacity-50" />
                    <p>Sem imagens disponíveis</p>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Business Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    {business.logo_url && (
                      <img 
                        src={business.logo_url}
                        alt={business.name}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h1 className="text-2xl font-bold text-slate-800">{business.name}</h1>
                        {business.is_verified && (
                          <CheckCircle className="w-5 h-5 text-blue-500" />
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">
                          {segmentLabels[business.segment]}
                        </Badge>
                        {business.is_featured && (
                          <Badge className="bg-amber-100 text-amber-700">
                            <Star className="w-3 h-3 mr-1 fill-current" />
                            Destaque
                          </Badge>
                        )}
                        {business.google_rating && (
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-amber-400 fill-current" />
                            {business.google_rating.toFixed(1)}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" onClick={handleShare}>
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <p className="text-slate-600 mb-6">
                    {business.description}
                  </p>

                  {/* Services */}
                  {business.services && business.services.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-slate-800 mb-3">Serviços / Produtos</h3>
                      <div className="flex flex-wrap gap-2">
                        {business.services.map((service, index) => (
                          <Badge key={index} variant="secondary" className="bg-slate-100">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  {business.tags && business.tags.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-3">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {business.tags.map((tag, index) => (
                          <Badge key={index} variant="outline">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Location */}
              <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-800 mb-4">Localização</h3>
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div>
                      <p className="text-slate-600">{business.address || `${business.city}, ${business.state}`}</p>
                      <p className="text-sm text-slate-500">{business.city}, {business.state}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonials */}
              {testimonials.length > 0 && (
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-800 mb-4">Depoimentos</h3>
                    <div className="space-y-4">
                      {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="border-l-4 border-orange-500 pl-4 py-2">
                          <div className="flex items-center gap-2 mb-2">
                            <img 
                              src={testimonial.author_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.author_name)}&background=random`}
                              alt={testimonial.author_name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <p className="font-medium text-slate-800 text-sm">{testimonial.author_name}</p>
                              <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`w-3 h-3 ${i < testimonial.rating ? 'text-amber-400 fill-current' : 'text-slate-300'}`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                          <p className="text-slate-600 text-sm italic">"{testimonial.content}"</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-6 space-y-4"
            >
              {/* Contact Card */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-800 mb-4">Contato</h3>
                  
                  <Button 
                    className="w-full mb-4 bg-green-500 hover:bg-green-600"
                    onClick={handleWhatsApp}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chamar no WhatsApp
                  </Button>

                  <div className="space-y-4">
                    {business.whatsapp && (
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                          <Phone className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Telefone</p>
                          <p className="text-slate-800">{business.whatsapp}</p>
                        </div>
                      </div>
                    )}

                    {business.email && (
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                          <Mail className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">E-mail</p>
                          <a href={`mailto:${business.email}`} className="text-slate-800 hover:text-amber-600">
                            {business.email}
                          </a>
                        </div>
                      </div>
                    )}

                    {business.website && (
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                          <Globe className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Website</p>
                          <a 
                            href={business.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-slate-800 hover:text-amber-600 flex items-center gap-1"
                          >
                            Visitar site <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    )}

                    {business.operating_hours && (
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                          <Clock className="w-5 h-5 text-amber-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Horário</p>
                          <p className="text-slate-800">{business.operating_hours}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Social Links */}
              {(business.instagram || business.linkedin || business.facebook || business.youtube || business.tiktok) && (
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-800 mb-4">Redes Sociais</h3>
                    <div className="flex flex-wrap gap-3">
                      {business.instagram && (
                        <a 
                          href={business.instagram.startsWith('http') ? business.instagram : `https://instagram.com/${business.instagram}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                        >
                          <Instagram className="w-5 h-5" />
                        </a>
                      )}
                      {business.linkedin && (
                        <a 
                          href={business.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                      )}
                      {business.facebook && (
                        <a 
                          href={business.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                        >
                          <Facebook className="w-5 h-5" />
                        </a>
                      )}
                      {business.youtube && (
                        <a 
                          href={business.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-red-500 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                        >
                          <Youtube className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Google Business */}
              {business.google_business_url && (
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <a 
                      href={business.google_business_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white border flex items-center justify-center">
                          <img 
                            src="https://www.google.com/favicon.ico" 
                            alt="Google" 
                            className="w-5 h-5"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">Ver no Google</p>
                          {business.google_rating && (
                            <div className="flex items-center gap-1 text-sm text-slate-500">
                              <Star className="w-3 h-3 text-amber-400 fill-current" />
                              {business.google_rating.toFixed(1)} estrelas
                            </div>
                          )}
                        </div>
                      </div>
                      <ExternalLink className="w-5 h-5 text-slate-400" />
                    </a>
                  </CardContent>
                </Card>
              )}

              {/* Report */}
              <div className="text-center">
                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-red-500">
                  <Flag className="w-4 h-4 mr-1" />
                  Denunciar negócio
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}