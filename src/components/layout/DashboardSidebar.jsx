import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Building2, 
  Heart, 
  User, 
  Settings, 
  LogOut,
  Crown,
  Shield,
  Flag,
  Users,
  ChevronLeft,
  ChevronRight,
  Store,
  MessageSquare,
  FileText,
  Target,
  Home,
  ChevronDown,
  ChevronUp,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Logo from "@/components/ui/Logo";
import { createPageUrl } from "@/utils";

const memberLinks = [
  { label: "Dashboard", href: "Dashboard", icon: LayoutDashboard },
  { label: "Cursos", href: "Courses", icon: BookOpen },
  { label: "Catálogo de Negócios", href: "BusinessDirectory", icon: Building2 },
  { label: "Fóruns", href: "Forums", icon: MessageSquare },
  { label: "Chat", href: "Chat", icon: MessageSquare },
  { label: "Blog", href: "Blog", icon: FileText },
];

const spiritualLinks = [
  { label: "Visão Geral", href: "SpiritualHome", icon: Sparkles },
  { label: "Bíblia", href: "Bible", icon: BookOpen },
  { label: "Anotações Públicas", href: "PublicAnnotations", icon: FileText },
];

const myAccountLinks = [
  { label: "Meu Perfil", href: "Profile", icon: User },
  { label: "Meu Negócio", href: "MyBusiness", icon: Store },
  { label: "Meus Artigos", href: "MyArticles", icon: FileText },
  { label: "Meus Cursos", href: "MyCourses", icon: BookOpen },
  { label: "Configurações", href: "Settings", icon: Settings },
];

const adminLinks = [
  { label: "Admin Dashboard", href: "AdminDashboard", icon: Shield },
  { label: "Gerenciar Usuários", href: "AdminUsers", icon: Users },
  { label: "Gerenciar Negócios", href: "AdminBusinesses", icon: Building2 },
  { label: "Gerenciar Artigos", href: "AdminArticles", icon: FileText },
  { label: "Leads E-books", href: "AdminLeads", icon: Target },
  { label: "Gerenciar Cursos", href: "AdminCourses", icon: BookOpen },
  { label: "Gerenciar Planos", href: "AdminPlans", icon: Crown },
  { label: "Denúncias", href: "AdminReports", icon: Flag },
];

export default function DashboardSidebar({ 
  user, 
  userProfile, 
  collapsed = false, 
  onToggle,
  onLogout 
}) {
  const [spiritualOpen, setSpiritualOpen] = React.useState(false);
  const location = useLocation();
  const isAdmin = user?.role === 'admin';
  const isPremium = userProfile?.membership_type === 'premium' || isAdmin;

  const isActive = (href) => {
    const url = createPageUrl(href);
    return location.pathname === url;
  };

  const NavLink = ({ link }) => (
    <Link
      to={createPageUrl(link.href)}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group
        ${isActive(link.href) 
          ? 'bg-amber-100 text-amber-700 font-medium' 
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }
      `}
    >
      <link.icon className={`w-5 h-5 flex-shrink-0 ${isActive(link.href) ? 'text-amber-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
      {!collapsed && <span className="truncate">{link.label}</span>}
    </Link>
  );

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-200 flex flex-col transition-all duration-300 z-40
        ${collapsed ? 'w-20' : 'w-64'}
      `}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
        <Link to={createPageUrl("Dashboard")}>
          <Logo size="small" variant={collapsed ? "icon" : "full"} />
        </Link>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onToggle}
          className="hidden lg:flex"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* User Info */}
      <div className={`px-4 py-4 border-b border-slate-100 ${collapsed ? 'items-center' : ''}`}>
        <div className="flex items-center gap-3">
          <img 
            src={userProfile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || 'U')}&background=B8860B&color=fff`}
            alt={user?.full_name}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-800 truncate">{user?.full_name}</p>
              <div className="flex items-center gap-1.5">
                {isAdmin ? (
                  <Badge className="bg-red-100 text-red-700 text-xs px-1.5">
                    <Shield className="w-3 h-3 mr-1" />
                    Admin
                  </Badge>
                ) : isPremium ? (
                  <Badge className="bg-amber-100 text-amber-700 text-xs px-1.5">
                    <Crown className="w-3 h-3 mr-1" />
                    Premium
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="text-xs">Free</Badge>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Site Link */}
        <div className="space-y-1">
          <Link
            to={createPageUrl("Home")}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <Home className="w-5 h-5 flex-shrink-0 text-slate-400" />
            {!collapsed && <span className="truncate">Site Institucional</span>}
          </Link>
        </div>

        {/* Main Links */}
        <div className="space-y-1">
          {!collapsed && <p className="text-xs font-medium text-slate-400 uppercase tracking-wider px-3 mb-2">Menu</p>}
          {memberLinks.map((link) => (
            <NavLink key={link.href} link={link} />
          ))}
          
          {/* Espiritual Submenu */}
          {!collapsed && (
            <div>
              <button
                onClick={() => setSpiritualOpen(!spiritualOpen)}
                className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg transition-all duration-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 flex-shrink-0 text-slate-400" />
                  <span>Espiritual</span>
                </div>
                {spiritualOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {spiritualOpen && (
                <div className="ml-6 mt-1 space-y-1 border-l-2 border-slate-200 pl-2">
                  {spiritualLinks.map((link) => (
                    <NavLink key={link.href} link={link} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* My Account */}
        <div className="space-y-1">
          {!collapsed && <p className="text-xs font-medium text-slate-400 uppercase tracking-wider px-3 mb-2">Minha Conta</p>}
          {myAccountLinks.map((link) => (
            <NavLink key={link.href} link={link} />
          ))}
        </div>

        {/* Admin Links */}
        {isAdmin && (
          <div className="space-y-1">
            <Separator className="my-4" />
            {!collapsed && <p className="text-xs font-medium text-red-500 uppercase tracking-wider px-3 mb-2">Administração</p>}
            {adminLinks.map((link) => (
              <NavLink key={link.href} link={link} />
            ))}
          </div>
        )}
      </nav>

      {/* Upgrade Banner */}
      {!isPremium && !isAdmin && !collapsed && (
        <div className="mx-3 mb-4">
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white">
            <Crown className="w-8 h-8 mb-2" />
            <p className="font-semibold mb-1">Seja Premium</p>
            <p className="text-xs text-amber-100 mb-3">Acesso a todos os cursos e recursos exclusivos</p>
            <Link to={createPageUrl("Plans")}>
              <Button size="sm" variant="secondary" className="w-full bg-white text-amber-600 hover:bg-amber-50">
                Ver Planos
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Logout */}
      <div className="p-3 border-t border-slate-100">
        <Button 
          variant="ghost" 
          onClick={onLogout}
          className={`text-slate-600 hover:text-red-600 hover:bg-red-50 ${collapsed ? 'w-full justify-center' : 'w-full justify-start'}`}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="ml-3">Sair</span>}
        </Button>
      </div>
    </aside>
  );
}