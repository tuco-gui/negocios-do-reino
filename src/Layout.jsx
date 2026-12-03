import React, { useState, useEffect } from 'react';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";
import { Link } from "react-router-dom";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

// Pages that don't need the dashboard layout
const guestPages = new Set(['Courses','CourseDetail','Spiritual','SpiritualHome','SpiritualDiscover','SpiritualLibrary','SpiritualVideos','Bible','PublicAnnotations','DevotionalDetail','DevotionalPlans','DevotionalPlanDetail','DevotionalPlanView','ApostleWord','Forums']);
const publicPages = [
  'Home', 'About', 'HowItWorks', 'Plans', 'Contact', 
  'Terms', 'Privacy', 'CommunityGuidelines',
  'BusinessDirectory', 'BusinessDetail', 'Blog', 'ArticleDetail'
];

export default function Layout({ children, currentPageName }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isPublicPage = publicPages.includes(currentPageName);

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

  const { data: userProfile } = useQuery({
    queryKey: ['userProfile', user?.email],
    queryFn: async () => {
      const profiles = await community.entities.UserProfile.filter({ user_email: user?.email });
      let profile = profiles[0];
      
      // Se é admin e não tem perfil, criar com premium
      if (user?.role === 'admin' && !profile) {
        profile = await community.entities.UserProfile.create({
          user_email: user.email,
          membership_type: 'premium'
        });
      }
      
      // Se é admin e perfil não é premium, atualizar
      if (user?.role === 'admin' && profile && profile.membership_type !== 'premium') {
        await community.entities.UserProfile.update(profile.id, {
          membership_type: 'premium'
        });
        profile.membership_type = 'premium';
      }
      
      return profile || null;
    },
    enabled: !!user?.email && !isPublicPage
  });

  const handleLogout = async () => {
    await community.auth.logout();
  };

  // Public pages don't have the dashboard wrapper
  if (isPublicPage) {
    return <>{children}</>;
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user && guestPages.has(currentPageName)) {
    return <div className="min-h-screen guest-experience bg-stone-50"><PublicHeader/><div className="max-w-7xl mx-auto px-4 pt-4"><div className="guest-notice"><div><strong>Explore a comunidade</strong><p>Conheça o conteúdo gratuitamente. Crie sua conta para participar e salvar seu progresso.</p></div><Link to={'/register?from='+encodeURIComponent(window.location.pathname+window.location.search)} className="guest-cta">Criar conta gratuita</Link></div></div>{children}<PublicFooter/></div>;
  }
  if (!user) {
    return <div className="min-h-screen bg-stone-50"><PublicHeader/><main className="max-w-xl mx-auto px-6 py-24 text-center"><h1 className="text-3xl font-bold mb-4">Participe da comunidade</h1><p className="text-slate-600 mb-8">Crie uma conta gratuita ou entre para acessar esta área e interagir com outros membros.</p><div className="flex flex-wrap gap-3 justify-center"><Link to={"/register?from="+encodeURIComponent(window.location.pathname+window.location.search)} className="guest-cta">Criar conta gratuita</Link><Button variant="outline" onClick={() => community.auth.redirectToLogin(window.location.href)}>Já tenho conta</Button></div></main><PublicFooter/></div>;
  }
  // Dashboard layout for authenticated pages
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <DashboardSidebar
          user={user}
          userProfile={userProfile}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          onLogout={handleLogout}
        />
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b px-4 py-3 flex items-center justify-between">
        <img 
          src="https://gdayhlbbivwahvuolibf.supabase.co/storage/v1/object/public/community-media/legacy/a8d766dfd_Designsemnome2.png"
          alt="Aliança Sobrenatural"
          className="h-10 object-contain"
        />
        
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <DashboardSidebar
              user={user}
              userProfile={userProfile}
              collapsed={false}
              onToggle={() => {}}
              onLogout={handleLogout}
            />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main 
        className={`transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'
        }`}
      >
        {children}
      </main>
    </div>
  );
}