import { supabase } from '@/api/communityClient';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { 
  Mail, 
  MessageSquare,
  CheckCircle
} from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";



export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {const {error}=await supabase.from("ContactMessage").insert({name:formData.name.trim(),email:formData.email.trim(),subject:formData.subject.trim(),message:formData.message.trim()});if(error)throw error;setIsSubmitted(true);}catch(error){alert("Não foi possível enviar sua mensagem. Confira os dados e tente novamente.");}finally{setIsSubmitting(false);}
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-amber-100 text-amber-700 border-0 mb-6">Contato</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Fale{" "}
                <span className="text-amber-600">conosco</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Tem dúvidas, sugestões ou quer saber mais sobre a Conexão Sobrenatural? 
                Estamos aqui para ajudar!
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Form */}
              <div className="lg:col-span-3">
                <Card className="border-0 shadow-xl">
                  <CardContent className="p-8">
                    {isSubmitted ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                      >
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                          <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-3">
                          Mensagem enviada!
                        </h3>
                        <p className="text-slate-500 mb-6">
                          Obrigado pelo contato! Sua mensagem foi registrada.
                        </p>
                        <Button 
                          variant="outline"
                          onClick={() => {
                            setIsSubmitted(false);
                            setFormData({ name: '', email: '', subject: '', message: '' });
                          }}
                        >
                          Enviar nova mensagem
                        </Button>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name">Nome completo</Label>
                            <Input
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Seu nome"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">E-mail</Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="seu@email.com"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="subject">Assunto</Label>
                          <Input
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="Qual o assunto da sua mensagem?"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Mensagem</Label>
                          <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Escreva sua mensagem aqui..."
                            rows={6}
                            required
                          />
                        </div>

                        <Button 
                          type="submit" 
                          size="lg" 
                          className="w-full bg-orange-700 hover:bg-orange-800 text-white"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>Enviando...</>
                          ) : (
                            <>
                              Enviar Mensagem
                              
                            </>
                          )}
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Contact Info */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                        <Mail className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800">E-mail</h3>
                        <p className="text-slate-600 text-sm">Canal de atendimento pelo formulário</p>
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm">
                      Utilize o formulário ao lado para entrar em contato.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800">WhatsApp</h3>
                        <p className="text-slate-600 text-sm">Canal em definição</p>
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm">
                      Enquanto isso, envie sua mensagem pelo formulário.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-800 mb-4">Redes Sociais</h3>
                    <p className="text-sm text-slate-600">Os canais oficiais serão divulgados assim que estiverem disponíveis.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}