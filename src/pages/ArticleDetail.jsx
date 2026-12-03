import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import EbookDownloadModal from "@/components/modals/EbookDownloadModal";
import { 
  ArrowLeft,
  Clock,
  Eye,
  Share2,
  Download,
  FileText,
  Star,
  Facebook,
  Twitter,
  Linkedin,
  ThumbsUp,
  Heart,
  Lightbulb,
  Flame,
  MessageCircle,
  Send
} from "lucide-react";
import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";
import PageNavigation from "@/components/ui/PageNavigation";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import ReactMarkdown from 'react-markdown';

const categoryLabels = {
  fe_negocios: "Fé & Negócios",
  gestao: "Gestão",
  lideranca: "Liderança",
  marketing: "Marketing",
  financas: "Finanças",
  proposito: "Propósito",
  testemunhos: "Testemunhos",
  outros: "Outros"
};

export default function ArticleDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const articleId = urlParams.get('id');
  const queryClient = useQueryClient();
  const [rating, setRating] = useState(0);
  const [selectedReaction, setSelectedReaction] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [user, setUser] = useState(null);
  const [isEbookModalOpen, setIsEbookModalOpen] = useState(false);

  const { data: article } = useQuery({
    queryKey: ['article', articleId],
    queryFn: async () => {
      const articles = await community.entities.Article.filter({ id: articleId });
      const article = articles[0];
      
      if (article) {
        await community.entities.Article.update(article.id, {
          views_count: (article.views_count || 0) + 1
        });
      }
      
      return article;
    },
    enabled: !!articleId
  });

  const { data: reactions = [] } = useQuery({
    queryKey: ['articleReactions', articleId],
    queryFn: () => community.entities.ArticleReaction.filter({ article_id: articleId }),
    enabled: !!articleId
  });

  const { data: comments = [] } = useQuery({
    queryKey: ['articleComments', articleId],
    queryFn: () => community.entities.ArticleComment.filter({ article_id: articleId, is_approved: true }, '-created_date'),
    enabled: !!articleId
  });

  const { data: userProfile } = useQuery({
    queryKey: ['userProfile', user?.email],
    queryFn: async () => {
      const profiles = await community.entities.UserProfile.filter({ user_email: user?.email });
      return profiles[0] || null;
    },
    enabled: !!user?.email
  });

  const { data: userPlan } = useQuery({
    queryKey: ['userPlan', userProfile?.membership_type],
    queryFn: async () => {
      if (!userProfile?.membership_type) return null;
      const plans = await community.entities.Plan.filter({ 
        slug: userProfile.membership_type,
        is_active: true 
      });
      return plans[0] || null;
    },
    enabled: !!userProfile?.membership_type
  });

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
      }
    };
    loadUser();
  }, []);

  const reactionMutation = useMutation({
    mutationFn: async (reactionType) => {
      const userIdentifier = user?.id || `anon_${crypto.randomUUID()}`;
      await community.entities.ArticleReaction.create({
        article_id: articleId,
        reaction_type: reactionType,
        user_identifier: userIdentifier
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['articleReactions', articleId]);
    }
  });

  const commentMutation = useMutation({
    mutationFn: async (commentData) => {
      await community.entities.ArticleComment.create(commentData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['articleComments', articleId]);
      setCommentText('');
    }
  });

  const handleReaction = (type) => {
    setSelectedReaction(type);
    reactionMutation.mutate(type);
  };

  const handleComment = async () => {
    if (!user) {
      community.auth.redirectToLogin();
      return;
    }
    
    if (!commentText.trim()) return;
    
    await commentMutation.mutateAsync({
      article_id: articleId,
      author_email: user.email,
      author_name: user.full_name,
      author_avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.full_name)}&background=random`,
      content: commentText
    });
  };

  const reactionIcons = {
    like: { icon: ThumbsUp, label: 'Gostei', color: 'text-blue-600' },
    love: { icon: Heart, label: 'Amei', color: 'text-red-600' },
    insight: { icon: Lightbulb, label: 'Insight', color: 'text-yellow-600' },
    fire: { icon: Flame, label: 'Top', color: 'text-orange-600' }
  };

  const getReactionCount = (type) => {
    return reactions.filter(r => r.reaction_type === type).length;
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = article?.title || '';
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`
    };
    
    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  const splitContent = (content) => {
    const sections = content.split('\n## ');
    return sections.map((section, index) => {
      if (index === 0) return section;
      return '## ' + section;
    });
  };

  const contentSections = article?.content ? splitContent(article.content) : [];

  // Verificar acesso por plano
  const hasAccessToArticle = () => {
    if (!article) return true; // Artigo ainda carregando
    if (!user) return true; // Artigos públicos para não-logados por padrão
    if (!userPlan) return true; // Sem plano definido, acesso público
    
    // Se o plano tem allowed_article_ids vazio, significa acesso a todos
    if (!userPlan.allowed_article_ids || userPlan.allowed_article_ids.length === 0) {
      return true;
    }
    
    // Verificar se o artigo está na lista de permitidos
    return userPlan.allowed_article_ids.includes(articleId);
  };

  const hasAccess = hasAccessToArticle();

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <PublicHeader />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Artigo não encontrado</h2>
            <Link to={createPageUrl("Blog")}>
              <Button variant="outline">Voltar para o Blog</Button>
            </Link>
          </div>
        </div>
        <PublicFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      {/* Article Header */}
      <article className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link to={createPageUrl("Blog")} className="inline-flex items-center text-slate-500 hover:text-orange-600 mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para o Blog
            </Link>

            {/* Author Info */}
            <div className="flex items-center gap-4 mb-6">
              <img 
                src={article.author_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(article.author_name)}&background=random`}
                alt={article.author_name}
                className="w-14 h-14 rounded-full border-2 border-orange-500"
              />
              <div>
                <p className="font-semibold text-slate-800">{article.author_name}</p>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <span>{article.publish_date && format(new Date(article.publish_date), "d 'de' MMMM, yyyy", { locale: ptBR })}</span>
                  <span>•</span>
                  <span>{article.reading_time || 5} min de leitura</span>
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight uppercase">
              {article.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-6 h-6 cursor-pointer transition-colors ${
                    star <= rating ? 'fill-orange-500 text-orange-500' : 'text-slate-300'
                  }`}
                  onClick={() => setRating(star)}
                />
              ))}
              <span className="text-sm text-slate-600 ml-2">Ainda sem avaliações</span>
            </div>

            {/* Excerpt */}
            <div className="text-lg text-slate-700 leading-relaxed mb-8 bg-slate-50 p-6 rounded-lg border-l-4 border-orange-500">
              {article.excerpt}
            </div>
          </div>
        </div>
      </article>

      {/* Content Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Access Control */}
            {!hasAccess ? (
              <Card className="border-2 border-amber-200 bg-amber-50 my-12">
                <CardContent className="p-8 text-center">
                  <Lock className="w-16 h-16 text-amber-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">
                    Conteúdo Exclusivo para Membros
                  </h3>
                  <p className="text-slate-600 mb-6 max-w-md mx-auto">
                    Este artigo está disponível apenas para membros do plano Premium. 
                    Faça upgrade e tenha acesso a conteúdos exclusivos!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link to={createPageUrl("Plans")}>
                      <Button className="bg-amber-500 hover:bg-amber-600">
                        Ver Planos
                      </Button>
                    </Link>
                    <Link to={createPageUrl("Blog")}>
                      <Button variant="outline">
                        Voltar ao Blog
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* First Section */}
                {contentSections[0] && (
                  <div className="article-content text-slate-700 text-lg leading-relaxed space-y-6 mb-12">
                    <ReactMarkdown
                  components={{
                    h2: ({node, ...props}) => <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 uppercase" {...props} />,
                    h3: ({node, ...props}) => <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4 uppercase" {...props} />,
                    p: ({node, ...props}) => <p className="mb-6 leading-relaxed" {...props} />,
                    blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-orange-500 pl-6 py-4 my-8 bg-slate-50 italic text-slate-700" {...props} />,
                    ul: ({node, ...props}) => <ul className="space-y-3 my-6 ml-6" {...props} />,
                    li: ({node, ...props}) => <li className="flex items-start gap-3"><span className="text-orange-500 mt-1">•</span><span {...props} /></li>,
                    strong: ({node, ...props}) => <strong className="font-bold text-slate-900" {...props} />,
                  }}
                >
                  {contentSections[0]}
                </ReactMarkdown>
              </div>
            )}

            {/* Cover Image in the middle */}
            {article?.cover_image && (
              <div className="my-12">
                <img 
                  src={article.cover_image}
                  alt={article.title}
                  className="w-full rounded-lg shadow-xl"
                />
              </div>
            )}

            {/* Second Section */}
            {contentSections[1] && (
              <div className="article-content text-slate-700 text-lg leading-relaxed space-y-6 mb-12">
                <ReactMarkdown
                  components={{
                    h2: ({node, ...props}) => <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 uppercase" {...props} />,
                    h3: ({node, ...props}) => <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4 uppercase" {...props} />,
                    p: ({node, ...props}) => <p className="mb-6 leading-relaxed" {...props} />,
                    blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-orange-500 pl-6 py-4 my-8 bg-slate-50 italic text-slate-700" {...props} />,
                    ul: ({node, ...props}) => <ul className="space-y-3 my-6 ml-6" {...props} />,
                    li: ({node, ...props}) => <li className="flex items-start gap-3"><span className="text-orange-500 mt-1">•</span><span {...props} /></li>,
                    strong: ({node, ...props}) => <strong className="font-bold text-slate-900" {...props} />,
                  }}
                >
                  {contentSections[1]}
                </ReactMarkdown>
              </div>
            )}

            {/* E-book CTA */}
            <Card className="my-12 overflow-hidden border-0 shadow-xl">
              <div className="grid md:grid-cols-2 items-center">
                <div className="bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2 text-orange-500 uppercase">O Protocolo da Excelência</h3>
                  <p className="text-lg text-slate-300 mb-6">
                    A Ciência de Unir Fé, Gestão e Crescimento
                  </p>
                  <Button 
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3"
                    onClick={() => setIsEbookModalOpen(true)}
                  >
                    <Download className="w-5 h-5 mr-2" />
                    E-BOOK GRÁTIS
                  </Button>
                </div>
                <div className="aspect-square bg-slate-800 flex items-center justify-center p-8">
                  <img 
                    src="https://gdayhlbbivwahvuolibf.supabase.co/storage/v1/object/public/community-media/legacy/19b039d2c_SeuTrabalhoSeuministerio.png"
                    alt="O Protocolo da Excelência"
                    className="rounded-lg shadow-2xl max-h-full object-contain"
                  />
                </div>
              </div>
              <div className="bg-slate-50 p-4 text-center text-sm text-slate-600">
                Baixe grátis seu e-book e descubra como unir fé, gestão e crescimento no seu negócio.
              </div>
            </Card>

            {/* Ebook Download Modal */}
            <EbookDownloadModal
              isOpen={isEbookModalOpen}
              onClose={() => setIsEbookModalOpen(false)}
              user={user}
              articleId={articleId}
              articleTitle={article?.title}
              ebookUrl="https://gdayhlbbivwahvuolibf.supabase.co/storage/v1/object/public/community-media/legacy/94934c0a6_SeuTrabalhoSeuministerio.pdf"
              ebookName="O Protocolo da Excelência"
            />

            {/* Remaining Sections */}
            {contentSections.slice(2).map((section, index) => (
              <div key={index} className="article-content text-slate-700 text-lg leading-relaxed space-y-6 mb-12">
                <ReactMarkdown
                  components={{
                    h2: ({node, ...props}) => <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 uppercase" {...props} />,
                    h3: ({node, ...props}) => <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4 uppercase" {...props} />,
                    p: ({node, ...props}) => <p className="mb-6 leading-relaxed" {...props} />,
                    blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-orange-500 pl-6 py-4 my-8 bg-slate-50 italic text-slate-700" {...props} />,
                    ul: ({node, ...props}) => <ul className="space-y-3 my-6 ml-6" {...props} />,
                    li: ({node, ...props}) => <li className="flex items-start gap-3"><span className="text-orange-500 mt-1">•</span><span {...props} /></li>,
                    strong: ({node, ...props}) => <strong className="font-bold text-slate-900" {...props} />,
                  }}
                >
                  {section}
                </ReactMarkdown>
              </div>
            ))}

            {/* Video Embed Space */}
            <div className="my-12 aspect-video bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center">
              <div className="text-center text-white p-8">
                <div className="w-20 h-20 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-4">
                  <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center">
                    <div className="w-0 h-0 border-l-8 border-l-white border-t-6 border-t-transparent border-b-6 border-b-transparent ml-1"></div>
                  </div>
                </div>
                <p className="text-lg font-medium">Vídeo em breve</p>
              </div>
            </div>

            {/* Final CTA Banner */}
            <Card className="my-12 overflow-hidden border-0 shadow-xl">
              <div className="bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 p-8 md:p-12 text-center text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Faça Parte da Comunidade Aliança Sobrenatural
                </h3>
                <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                  Junte-se a empreendedores cristãos que estão transformando seus negócios com propósito e fé.
                </p>
                <Link to={createPageUrl("Register")}>
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg">
                    Quero Fazer Parte!
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Download Material */}
            <Card className="my-12 border-2 border-orange-200 hover:border-orange-400 transition-colors">
              <div className="p-6 flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-8 h-8 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 mb-1">Material Complementar</h4>
                    <p className="text-sm text-slate-600">Baixe o PDF com insights e ferramentas práticas</p>
                  </div>
                </div>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </Card>

            {/* Reactions */}
            <div className="my-12 pt-8 border-t">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Como você se sentiu com este artigo?</h3>
              <div className="flex flex-wrap gap-3">
                {Object.entries(reactionIcons).map(([type, { icon: Icon, label, color }]) => {
                  const count = getReactionCount(type);
                  const isSelected = selectedReaction === type;
                  return (
                    <Button
                      key={type}
                      variant={isSelected ? "default" : "outline"}
                      className={`flex items-center gap-2 ${isSelected ? 'bg-orange-500' : ''}`}
                      onClick={() => handleReaction(type)}
                    >
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : color}`} />
                      <span>{label}</span>
                      {count > 0 && <span className="ml-1 font-bold">{count}</span>}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Comments Section */}
            <div className="my-12 pt-8 border-t">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <MessageCircle className="w-6 h-6" />
                Comentários ({comments.length})
              </h3>

              {/* Comment Form */}
              <Card className="mb-8 p-4 bg-slate-50">
                <Textarea
                  placeholder={user ? "Deixe seu comentário..." : "Faça login para comentar"}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="mb-3 min-h-24"
                  disabled={!user}
                />
                <div className="flex justify-between items-center">
                  {!user && (
                    <p className="text-sm text-slate-600">
                      Você precisa estar logado para comentar
                    </p>
                  )}
                  <Button 
                    className="bg-orange-500 hover:bg-orange-600 text-white ml-auto"
                    onClick={handleComment}
                    disabled={!user || !commentText.trim()}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Publicar
                  </Button>
                </div>
              </Card>

              {/* Comments List */}
              <div className="space-y-6">
                {comments.map((comment) => (
                  <Card key={comment.id} className="p-6">
                    <div className="flex gap-4">
                      <img 
                        src={comment.author_avatar}
                        alt={comment.author_name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-slate-800">{comment.author_name}</span>
                          <span className="text-sm text-slate-500">
                            {format(new Date(comment.created_date), "d 'de' MMMM 'às' HH:mm", { locale: ptBR })}
                          </span>
                        </div>
                        <p className="text-slate-700">{comment.content}</p>
                      </div>
                    </div>
                  </Card>
                ))}

                {comments.length === 0 && (
                  <div className="text-center py-8 text-slate-500">
                    Seja o primeiro a comentar!
                  </div>
                )}
              </div>
            </div>

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="my-12">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, index) => (
                    <Badge 
                      key={index} 
                      variant="outline"
                      className="px-4 py-2 text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors cursor-pointer"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Share Buttons */}
            <div className="my-12 pt-8 border-t">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-slate-400" />
                  <span className="text-slate-600 font-medium">Compartilhar artigo</span>
                </div>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => handleShare('facebook')}
                    className="hover:bg-blue-50 hover:border-blue-500 hover:text-blue-600"
                  >
                    <Facebook className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => handleShare('twitter')}
                    className="hover:bg-sky-50 hover:border-sky-500 hover:text-sky-600"
                  >
                    <Twitter className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => handleShare('linkedin')}
                    className="hover:bg-blue-50 hover:border-blue-700 hover:text-blue-700"
                  >
                    <Linkedin className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Categories Links */}
            <div className="my-12 flex gap-4">
              <Badge className="bg-orange-500 text-white px-4 py-2">
                {categoryLabels[article.category]}
              </Badge>
            </div>
              </>
            )}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}