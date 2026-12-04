import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogIn, UserPlus, Bell } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { createPageUrl } from "@/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { label: "Início", href: "Home" },
  { label: "Sobre", href: "About" },
  { label: "Instituto", href: "Courses" },
  { label: "Empresas", href: "BusinessDirectory" },
  { label: "Espiritual", href: "SpiritualHome" },
  { label: "Fóruns", href: "Forums" },
  { label: "Blog", href: "Blog" },
  { label: "Contato", href: "Contact" },
];

export default function PublicHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const isAuthenticated = await community.auth.isAuthenticated();
        if (isAuthenticated) {
          const userData = await community.auth.me();
          setUser(userData);
        }
      } catch (error) {
        console.error('Error loading user:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, []);

  return (
    <header className="site-header sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link to={createPageUrl("Home")} className="flex items-center">
            <Logo size="default" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={createPageUrl(link.href)}
                className="text-sm font-medium text-slate-600 hover:text-amber-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center gap-3">
            {!isLoading && (
              user ? (
                <>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5 text-slate-600" />
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="flex items-center gap-2">
                        <img 
                          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.full_name)}&background=random`}
                          alt={user.full_name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-slate-700">{user.full_name}</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <Link to={createPageUrl("Profile")}>
                        <DropdownMenuItem>Perfil</DropdownMenuItem>
                      </Link>
                      <Link to={createPageUrl("Dashboard")}>
                        <DropdownMenuItem>Dashboard</DropdownMenuItem>
                      </Link>
                      <Link to={createPageUrl("Courses")}>
                        <DropdownMenuItem>Meus Cursos</DropdownMenuItem>
                      </Link>
                      <Link to={createPageUrl("MyBusiness")}>
                        <DropdownMenuItem>Minha Empresa</DropdownMenuItem>
                      </Link>
                      <DropdownMenuSeparator />
                      <Link to={createPageUrl("Settings")}>
                        <DropdownMenuItem>Configurações</DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem onClick={() => community.auth.logout()}>
                        Sair
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  <Button 
                    variant="ghost" 
                    className="text-slate-600"
                    onClick={() => community.auth.redirectToLogin()}
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Entrar
                  </Button>
                  <Button 
                    className="bg-orange-500 hover:bg-orange-600 text-white"
                    onClick={() => window.location.assign("/register?from="+encodeURIComponent(location.pathname+location.search))}
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Criar Conta
                  </Button>
                </>
              )
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="xl:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <Logo size="small" />
                </div>

                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={createPageUrl(link.href)}
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-3 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors font-medium"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto pt-6 border-t space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      setIsOpen(false);
                      community.auth.redirectToLogin();
                    }}
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Entrar
                  </Button>
                  <Button 
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                    onClick={() => {
                      setIsOpen(false);
                      window.location.assign("/register?from="+encodeURIComponent(location.pathname+location.search));
                    }}
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Criar Conta Gratuita
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}