import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { community } from '@/api/communityClient';
import { pagesConfig } from '@/pages.config';

export default function NavigationTracker() {
    const location = useLocation();
    const { isAuthenticated } = useAuth();
    const { Pages, mainPage } = pagesConfig;
    const mainPageKey = mainPage ?? Object.keys(Pages)[0];

    // Log user activity when navigating to a page
    useEffect(() => {
        // Extract page name from pathname
        const pathname = location.pathname;
        let pageName;

        if (pathname === '/' || pathname === '') {
            pageName = mainPageKey;
        } else {
            // Remove leading slash and get the first segment
            const pathSegment = pathname.replace(/^\//, '').split('/')[0];

            // Try case-insensitive lookup in Pages config
            const pageKeys = Object.keys(Pages);
            const matchedKey = pageKeys.find(
                key => key.toLowerCase() === pathSegment.toLowerCase()
            );

            pageName = matchedKey || null;
        }

        const publicTitles={Home:'Fé, negócios e propósito',About:'Sobre a comunidade',Courses:'Instituto e cursos',BusinessDirectory:'Catálogo de negócios',SpiritualHome:'Vida espiritual',Bible:'Bíblia',PublicAnnotations:'Anotações públicas',DevotionalPlans:'Planos devocionais',Forums:'Fóruns',Blog:'Artigos e insights',Contact:'Contato',Plans:'Planos'};
        document.title=(publicTitles[pageName]||'Comunidade')+' | Aliança Empreendedora';
        if (isAuthenticated && pageName) {
            community.appLogs.logUserInApp(pageName).catch(() => {
                // Silently fail - logging shouldn't break the app
            });
        }
    }, [location, isAuthenticated, Pages, mainPageKey]);

    return null;
}