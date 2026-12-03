import React from 'react';
import { Link } from 'react-router-dom';

import { createPageUrl } from "@/utils";

const footerLinks = {
  comunidade: [
    { label: "Sobre", href: "About" },
    { label: "Soluções", href: "HowItWorks" },
    { label: "Planos", href: "Plans" },
    { label: "Contato", href: "Contact" },
  ],
  recursos: [
    { label: "Instituto", href: "Courses" },
    { label: "Empresas", href: "BusinessDirectory" },
    { label: "Fóruns", href: "Forums" },
    { label: "Espiritual", href: "SpiritualHome" },
    { label: "Blog", href: "Blog" },
  ],
  legal: [
    { label: "Termos de Uso", href: "Terms" },
    { label: "Política de Privacidade", href: "Privacy" },
    { label: "Código de Conduta", href: "CommunityGuidelines" },
  ],
};



export default function PublicFooter() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img 
                src="https://gdayhlbbivwahvuolibf.supabase.co/storage/v1/object/public/community-media/legacy/a8d766dfd_Designsemnome2.png"
                alt="Aliança Sobrenatural"
                className="h-16 object-contain"
              />
            </div>
            <p className="text-slate-400 mb-6 max-w-md">
              Um ecossistema completo que une apoio espiritual, capacitação profissional 
              e networking com propósito para empreendedores cristãos.
            </p>
            <Link to="/Contact" className="text-slate-300 underline underline-offset-4">Entre em contato com a comunidade</Link>
          </div>

          {/* Comunidade */}
          <div>
            <h4 className="font-semibold text-white mb-4">Comunidade</h4>
            <ul className="space-y-3">
              {footerLinks.comunidade.map((link) => (
                <li key={link.href}>
                  <Link
                    to={createPageUrl(link.href)}
                    className="text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h4 className="font-semibold text-white mb-4">Recursos</h4>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link) => (
                <li key={link.href}>
                  <Link
                    to={createPageUrl(link.href)}
                    className="text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={createPageUrl(link.href)}
                    className="text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-300 text-sm">
            © {new Date().getFullYear()} Aliança Sobrenatural. Todos os direitos reservados.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            <a href="https://figueiramarketing.com.br" target="_blank" rel="noopener noreferrer" className="hover:underline">Feito pela Figueira Marketing</a>
          </p>
        </div>
      </div>
    </footer>
  );
}