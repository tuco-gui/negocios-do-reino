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
  Send,
  Instagram,
  Youtube,
  Linkedin,
  CheckCircle
} from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram", handle: "@conexaosobrenatural" },
  { icon: Youtube, href: "#", label: "YouTube", handle: "Conexão Sobrenatural" },
  { icon: Linkedin, href: "#", label: "LinkedIn", handle: "Conexão Sobrenatural" }
];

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
              initial={{ opacity: 0, y: 20 }}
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
                          Obrigado pelo contato! Nossa equipe responderá em até 24 horas úteis.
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
                          className="w-full bg-amber-500 hover:bg-amber-600"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>Enviando...</>
                          ) : (
                            <>
                              Enviar Mensagem
                              <Send className="w-5 h-5 ml-2" />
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
                        <a href="mailto:contato@conexaosobrenatural.com" className="text-amber-600 hover:underline">
                          contato@conexaosobrenatural.com
                        </a>
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm">
                      Respondemos em até 24 horas úteis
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
                        <a 
                          href="https://wa.me/5511999999999" 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 hover:underline"
                        >
                          (11) 99999-9999
                        </a>
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm">
                      Atendimento de seg. a sex., 9h às 18h
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-800 mb-4">Redes Sociais</h3>
                    <div className="space-y-4">
                      {socialLinks.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 text-slate-600 hover:text-amber-600 transition-colors"
                        >
                          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                            <social.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium">{social.label}</p>
                            <p className="text-sm text-slate-400">{social.handle}</p>
                          </div>
                        </a>
                      ))}
                    </div>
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