import React, { useState, useEffect } from 'react';
import { community, supabase } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Loader2, 
  Copy, 
  Share2,
  Highlighter,
  X,
  Settings,
  Type,
  BookOpen,
  FileText,
  Eye
} from "lucide-react";
import toast, { Toaster } from 'react-hot-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import AchievementToast from "@/components/gamification/AchievementToast";
import { useAchievements } from "@/components/gamification/useAchievements";
import AnnotationModal from "@/components/bible/AnnotationModal";
import ViewAnnotationsModal from "@/components/bible/ViewAnnotationsModal";
import { useMutation, useQueryClient } from '@tanstack/react-query';

// Lista de livros da Bíblia em português
const books = [
  { id: "GEN", abbrev: "gn", name: "Gênesis", testament: "old", chapters: 50 },
  { id: "EXO", abbrev: "ex", name: "Êxodo", testament: "old", chapters: 40 },
  { id: "LEV", abbrev: "lv", name: "Levítico", testament: "old", chapters: 27 },
  { id: "NUM", abbrev: "nm", name: "Números", testament: "old", chapters: 36 },
  { id: "DEU", abbrev: "dt", name: "Deuteronômio", testament: "old", chapters: 34 },
  { id: "JOS", abbrev: "js", name: "Josué", testament: "old", chapters: 24 },
  { id: "JDG", abbrev: "jz", name: "Juízes", testament: "old", chapters: 21 },
  { id: "RUT", abbrev: "rt", name: "Rute", testament: "old", chapters: 4 },
  { id: "1SA", abbrev: "1sm", name: "1 Samuel", testament: "old", chapters: 31 },
  { id: "2SA", abbrev: "2sm", name: "2 Samuel", testament: "old", chapters: 24 },
  { id: "1KI", abbrev: "1rs", name: "1 Reis", testament: "old", chapters: 22 },
  { id: "2KI", abbrev: "2rs", name: "2 Reis", testament: "old", chapters: 25 },
  { id: "1CH", abbrev: "1cr", name: "1 Crônicas", testament: "old", chapters: 29 },
  { id: "2CH", abbrev: "2cr", name: "2 Crônicas", testament: "old", chapters: 36 },
  { id: "EZR", abbrev: "ed", name: "Esdras", testament: "old", chapters: 10 },
  { id: "NEH", abbrev: "ne", name: "Neemias", testament: "old", chapters: 13 },
  { id: "EST", abbrev: "et", name: "Ester", testament: "old", chapters: 10 },
  { id: "JOB", abbrev: "job", name: "Jó", testament: "old", chapters: 42 },
  { id: "PSA", abbrev: "sl", name: "Salmos", testament: "old", chapters: 150 },
  { id: "PRO", abbrev: "pv", name: "Provérbios", testament: "old", chapters: 31 },
  { id: "ECC", abbrev: "ec", name: "Eclesiastes", testament: "old", chapters: 12 },
  { id: "SNG", abbrev: "ct", name: "Cantares", testament: "old", chapters: 8 },
  { id: "ISA", abbrev: "is", name: "Isaías", testament: "old", chapters: 66 },
  { id: "JER", abbrev: "jr", name: "Jeremias", testament: "old", chapters: 52 },
  { id: "LAM", abbrev: "lm", name: "Lamentações", testament: "old", chapters: 5 },
  { id: "EZK", abbrev: "ez", name: "Ezequiel", testament: "old", chapters: 48 },
  { id: "DAN", abbrev: "dn", name: "Daniel", testament: "old", chapters: 12 },
  { id: "HOS", abbrev: "os", name: "Oséias", testament: "old", chapters: 14 },
  { id: "JOL", abbrev: "jl", name: "Joel", testament: "old", chapters: 3 },
  { id: "AMO", abbrev: "am", name: "Amós", testament: "old", chapters: 9 },
  { id: "OBA", abbrev: "ob", name: "Obadias", testament: "old", chapters: 1 },
  { id: "JON", abbrev: "jn", name: "Jonas", testament: "old", chapters: 4 },
  { id: "MIC", abbrev: "mq", name: "Miquéias", testament: "old", chapters: 7 },
  { id: "NAM", abbrev: "na", name: "Naum", testament: "old", chapters: 3 },
  { id: "HAB", abbrev: "hc", name: "Habacuque", testament: "old", chapters: 3 },
  { id: "ZEP", abbrev: "sf", name: "Sofonias", testament: "old", chapters: 3 },
  { id: "HAG", abbrev: "ag", name: "Ageu", testament: "old", chapters: 2 },
  { id: "ZEC", abbrev: "zc", name: "Zacarias", testament: "old", chapters: 14 },
  { id: "MAL", abbrev: "ml", name: "Malaquias", testament: "old", chapters: 4 },
  { id: "MAT", abbrev: "mt", name: "Mateus", testament: "new", chapters: 28 },
  { id: "MRK", abbrev: "mc", name: "Marcos", testament: "new", chapters: 16 },
  { id: "LUK", abbrev: "lc", name: "Lucas", testament: "new", chapters: 24 },
  { id: "JHN", abbrev: "jo", name: "João", testament: "new", chapters: 21 },
  { id: "ACT", abbrev: "at", name: "Atos", testament: "new", chapters: 28 },
  { id: "ROM", abbrev: "rm", name: "Romanos", testament: "new", chapters: 16 },
  { id: "1CO", abbrev: "1co", name: "1 Coríntios", testament: "new", chapters: 16 },
  { id: "2CO", abbrev: "2co", name: "2 Coríntios", testament: "new", chapters: 13 },
  { id: "GAL", abbrev: "gl", name: "Gálatas", testament: "new", chapters: 6 },
  { id: "EPH", abbrev: "ef", name: "Efésios", testament: "new", chapters: 6 },
  { id: "PHP", abbrev: "fp", name: "Filipenses", testament: "new", chapters: 4 },
  { id: "COL", abbrev: "cl", name: "Colossenses", testament: "new", chapters: 4 },
  { id: "1TH", abbrev: "1ts", name: "1 Tessalonicenses", testament: "new", chapters: 5 },
  { id: "2TH", abbrev: "2ts", name: "2 Tessalonicenses", testament: "new", chapters: 3 },
  { id: "1TI", abbrev: "1tm", name: "1 Timóteo", testament: "new", chapters: 6 },
  { id: "2TI", abbrev: "2tm", name: "2 Timóteo", testament: "new", chapters: 4 },
  { id: "TIT", abbrev: "tt", name: "Tito", testament: "new", chapters: 3 },
  { id: "PHM", abbrev: "fm", name: "Filemom", testament: "new", chapters: 1 },
  { id: "HEB", abbrev: "hb", name: "Hebreus", testament: "new", chapters: 13 },
  { id: "JAS", abbrev: "tg", name: "Tiago", testament: "new", chapters: 5 },
  { id: "1PE", abbrev: "1pe", name: "1 Pedro", testament: "new", chapters: 5 },
  { id: "2PE", abbrev: "2pe", name: "2 Pedro", testament: "new", chapters: 3 },
  { id: "1JN", abbrev: "1jo", name: "1 João", testament: "new", chapters: 5 },
  { id: "2JN", abbrev: "2jo", name: "2 João", testament: "new", chapters: 1 },
  { id: "3JN", abbrev: "3jo", name: "3 João", testament: "new", chapters: 1 },
  { id: "JUD", abbrev: "jd", name: "Judas", testament: "new", chapters: 1 },
  { id: "REV", abbrev: "ap", name: "Apocalipse", testament: "new", chapters: 22 }
];

const highlightColors = [
  { color: 'yellow', class: 'bg-yellow-200' },
  { color: 'green', class: 'bg-green-200' },
  { color: 'blue', class: 'bg-blue-200' },
  { color: 'orange', class: 'bg-orange-200' },
  { color: 'pink', class: 'bg-pink-200' }
];

export default function Bible() {
  const [user, setUser] = useState(null);
  const [selectedBookId, setSelectedBookId] = useState("GEN");
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [selectedVersesForActions, setSelectedVersesForActions] = useState([]);
  const [showBookDialog, setShowBookDialog] = useState(false);
  const [dialogView, setDialogView] = useState('book');
  const [searchTerm, setSearchTerm] = useState("");
  const [highlights, setHighlights] = useState({});
  const [fontSize, setFontSize] = useState("medium");
  const [fontFamily, setFontFamily] = useState("sans");
  const [showVerseNumbers, setShowVerseNumbers] = useState(true);
  const [hasReadChapter, setHasReadChapter] = useState(false);
  const [showAnnotationModal, setShowAnnotationModal] = useState(false);
  const [singleVerseView, setSingleVerseView] = useState(null);
  const [skipVerseSelection, setSkipVerseSelection] = useState(false);
  const [showViewAnnotationsModal, setShowViewAnnotationsModal] = useState(false);
  const [selectedAnnotationsForView, setSelectedAnnotationsForView] = useState([]);
  const [selectedVerseForAnnotations, setSelectedVerseForAnnotations] = useState(null);
  const [annotationToEdit, setAnnotationToEdit] = useState(null);

  const { newAchievement, recordReading, recordBibleChapter, recordAnnotation } = useAchievements(user?.email);
  const queryClient = useQueryClient();

  const currentBook = books.find(b => b.id === selectedBookId);
  const filteredBooks = searchTerm 
    ? books.filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : books;

  const oldTestamentBooks = filteredBooks.filter(b => b.testament === "old");
  const newTestamentBooks = filteredBooks.filter(b => b.testament === "new");

  // Buscar anotações do capítulo atual
  const { data: annotations } = useQuery({
    queryKey: ['bibleAnnotations', selectedBookId, selectedChapter, user?.email],
    queryFn: async () => {
      if (!user?.email) {const {data,error}=await supabase.rpc('public_bible_notes',{book:selectedBookId,chapter:selectedChapter});if(error)throw error;return {myAnnotations:[],publicAnnotations:data||[]};}
      
      const myAnnotations = await community.entities.BibleAnnotation.filter({
        user_email: user.email,
        book_id: selectedBookId,
        chapter_number: selectedChapter
      });
      
      const allPublicAnnotations = await community.entities.BibleAnnotation.filter({
        book_id: selectedBookId,
        chapter_number: selectedChapter,
        is_public: true
      });
      
      const othersPublicAnnotations = allPublicAnnotations.filter(
        annotation => annotation.user_email !== user.email
      );
      
      return {
        myAnnotations,
        publicAnnotations: othersPublicAnnotations
      };
    },
    enabled: !!selectedBookId && !!selectedChapter,
    staleTime: 60000
  });

  // Buscar capítulo usando A Bíblia Digital
  const { data: chapterData, isLoading, error } = useQuery({
    queryKey: ['bible', selectedBookId, selectedChapter],
    queryFn: async () => {
      const version = 'nvi';
      const bookAbbrev = currentBook?.abbrev;
      const {data:{session}} = await supabase.auth.getSession();
      const token = session?.access_token;
      
      console.log('Buscando capítulo:', bookAbbrev, selectedChapter);
      
      const response = await fetch(
        `/api/bible?version=${version}&book=${bookAbbrev}&chapter=${selectedChapter}`,
        {
          headers: {
            ...(token ? {'Authorization': `Bearer ${token}`} : {})
          }
        }
      );
      
      if (!response.ok) {
        throw new Error('Erro ao carregar capítulo');
      }
      
      const data = await response.json();
      console.log('Resposta da API:', data);
      
      return { verses: data.verses };
    },
    enabled: !!selectedBookId && !!selectedChapter,
    retry: 2,
    staleTime: 30 * 60 * 1000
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

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const bookParam = params.get('book');
    const chapterParam = params.get('chapter');
    
    if (bookParam && books.find(b => b.id === bookParam)) {
      setSelectedBookId(bookParam);
    }
    
    if (chapterParam && !isNaN(chapterParam)) {
      setSelectedChapter(parseInt(chapterParam));
    }
  }, []);

  useEffect(() => {
    const savedHighlights = localStorage.getItem('bibleHighlights');
    if (savedHighlights) {
      setHighlights(JSON.parse(savedHighlights));
    }
    const savedSettings = JSON.parse(localStorage.getItem('bibleSettings') || '{}');
    if (savedSettings.fontSize) setFontSize(savedSettings.fontSize);
    if (savedSettings.fontFamily) setFontFamily(savedSettings.fontFamily);
    if (savedSettings.showVerseNumbers !== undefined) setShowVerseNumbers(savedSettings.showVerseNumbers);
    
    const savedSkipVerseSelection = localStorage.getItem('bibleSkipVerseSelection');
    if (savedSkipVerseSelection) {
      setSkipVerseSelection(JSON.parse(savedSkipVerseSelection));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bibleHighlights', JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    localStorage.setItem('bibleSettings', JSON.stringify({ fontSize, fontFamily, showVerseNumbers }));
  }, [fontSize, fontFamily, showVerseNumbers]);

  useEffect(() => {
    if (!user?.email || !chapterData?.verses?.length || hasReadChapter) return;

    const timer = setTimeout(async () => {
      setHasReadChapter(true);
      await recordReading('bible');
      await recordBibleChapter(currentBook?.abbrev, selectedChapter);
    }, 30000);

    return () => clearTimeout(timer);
  }, [user?.email, chapterData, hasReadChapter, recordReading, recordBibleChapter, currentBook, selectedChapter]);

  useEffect(() => {
    setHasReadChapter(false);
  }, [selectedBookId, selectedChapter]);

  const handlePreviousChapter = () => {
    setSelectedVersesForActions([]);
    setSingleVerseView(null);
    if (selectedChapter > 1) {
      setSelectedChapter(selectedChapter - 1);
    } else {
      const currentIndex = books.findIndex(b => b.id === selectedBookId);
      if (currentIndex > 0) {
        const prevBook = books[currentIndex - 1];
        setSelectedBookId(prevBook.id);
        setSelectedChapter(prevBook.chapters);
      }
    }
  };

  const handleNextChapter = () => {
    setSelectedVersesForActions([]);
    setSingleVerseView(null);
    if (selectedChapter < currentBook.chapters) {
      setSelectedChapter(selectedChapter + 1);
    } else {
      const currentIndex = books.findIndex(b => b.id === selectedBookId);
      if (currentIndex < books.length - 1) {
        const nextBook = books[currentIndex + 1];
        setSelectedBookId(nextBook.id);
        setSelectedChapter(1);
      }
    }
  };

  const handleBookSelect = (bookId) => {
    setSelectedBookId(bookId);
    setSelectedChapter(1);
    setSearchTerm("");
    setDialogView('chapter');
  };

  const handleChapterSelect = (chapter) => {
    setSelectedChapter(chapter);
    setSelectedVersesForActions([]);
    setSingleVerseView(null);
    
    if (skipVerseSelection) {
      setShowBookDialog(false);
      setDialogView('book');
    } else {
      setDialogView('verse');
    }
  };

  const handleVerseSelect = (verseNumber) => {
    setSingleVerseView(verseNumber);
    setShowBookDialog(false);
    setDialogView('book');
  };

  const handleViewFullChapter = () => {
    setSingleVerseView(null);
    setShowBookDialog(false);
    setDialogView('book');
  };

  const handleSkipVerseSelectionChange = (checked) => {
    setSkipVerseSelection(checked);
    localStorage.setItem('bibleSkipVerseSelection', JSON.stringify(checked));
  };

  const handleVerseClick = (verseNumber) => {
    setSelectedVersesForActions(prev => {
      if (prev.includes(verseNumber)) {
        return prev.filter(v => v !== verseNumber);
      } else {
        return [...prev, verseNumber];
      }
    });
  };

  const getSelectedVersesText = () => {
    if (selectedVersesForActions.length === 0) return '';
    
    const versesData = chapterData?.verses?.filter(v => 
      selectedVersesForActions.includes(v.number)
    ) || [];
    
    return versesData.map(v => `${v.number}. ${v.text}`).join('\n');
  };

  const formatVerseRange = () => {
    if (selectedVersesForActions.length === 0) return '';
    if (selectedVersesForActions.length === 1) {
      return `${currentBook.name} ${selectedChapter}:${selectedVersesForActions[0]}`;
    }
    
    const sorted = [...selectedVersesForActions].sort((a, b) => a - b);
    return `${currentBook.name} ${selectedChapter}:${sorted[0]}-${sorted[sorted.length - 1]}`;
  };

  const handleCopyVerses = () => {
    const text = `"${getSelectedVersesText()}" - ${formatVerseRange()}`;
    navigator.clipboard.writeText(text);
    toast.success('Versículos copiados!', { icon: '📋', duration: 2000 });
  };

  const handleHighlight = (color) => {
    if(!user){community.auth.redirectToLogin(window.location.href);return;}
    const newHighlights = { ...highlights };
    selectedVersesForActions.forEach(verseNumber => {
      const key = `${selectedBookId}-${selectedChapter}-${verseNumber}`;
      newHighlights[key] = color;
    });
    setHighlights(newHighlights);
    toast.success('Versículos destacados!', { icon: '🖍️', duration: 2000 });
  };

  const handleShare = async () => {
    const text = `"${getSelectedVersesText()}" - ${formatVerseRange()}`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
        toast.success('Compartilhado com sucesso!', { icon: '📤', duration: 2000 });
      } catch (err) {
        if (err.name !== 'AbortError') {
          toast.error('Erro ao compartilhar');
        }
      }
    } else {
      navigator.clipboard.writeText(text);
      toast.success('Copiado para área de transferência!', { icon: '📋', duration: 2000 });
    }
  };

  const handleAnnotate = () => {
    if(!user){community.auth.redirectToLogin(window.location.href);return;}
    setAnnotationToEdit(null);
    setShowAnnotationModal(true);
  };

  const handleViewAnnotations = (verseNumber, type) => {
    let annotationsToShow = [];
    
    if (type === 'my') {
      annotationsToShow = annotations.myAnnotations.filter(a => 
        a.verse_numbers.includes(verseNumber)
      );
    } else if (type === 'public') {
      annotationsToShow = annotations.publicAnnotations.filter(a => 
        a.verse_numbers.includes(verseNumber)
      );
    }
    
    setSelectedAnnotationsForView(annotationsToShow);
    setSelectedVerseForAnnotations(verseNumber);
    setShowViewAnnotationsModal(true);
  };

  const handleEditAnnotation = (annotation) => {
    setAnnotationToEdit(annotation);
    setShowViewAnnotationsModal(false);
    setShowAnnotationModal(true);
  };

  const deleteAnnotationMutation = useMutation({
    mutationFn: (id) => community.entities.BibleAnnotation.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bibleAnnotations'] });
      toast.success('Anotação excluída!', { icon: '🗑️', duration: 2000 });
      setShowViewAnnotationsModal(false);
    },
    onError: () => {
      toast.error('Erro ao excluir anotação');
    }
  });

  const handleDeleteAnnotation = (annotationId) => {
    deleteAnnotationMutation.mutate(annotationId);
  };

  const handleAnnotationSaved = async (annotation) => {
    await recordAnnotation(annotation.is_public);
    setSelectedVersesForActions([]);
  };

  const getVerseHighlight = (verseNumber) => {
    const key = `${selectedBookId}-${selectedChapter}-${verseNumber}`;
    return highlights[key] || null;
  };

  const getFontSizeClass = () => {
    switch(fontSize) {
      case 'small': return 'text-base';
      case 'medium': return 'text-lg';
      case 'large': return 'text-xl';
      default: return 'text-lg';
    }
  };

  const getFontFamilyClass = () => {
    return fontFamily === 'serif' ? 'font-serif' : 'font-sans';
  };

  return (
    <SpiritualLayout>
      <Toaster position="top-center" />
      {newAchievement && <AchievementToast achievement={newAchievement} onClose={() => {}} />}
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Button
              variant="outline"
              onClick={() => { setShowBookDialog(true); setDialogView('book'); }}
              className="flex-1 justify-between pr-3"
            >
              <span className="font-semibold">
                {currentBook?.name || "Livro"} {selectedChapter}
              </span>
              <ChevronRight className="w-4 h-4" />
            </Button>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Tamanho da Fonte</h4>
                    <div className="flex gap-2">
                      <Button 
                        variant={fontSize === 'small' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFontSize('small')}
                      >
                        <Type className="w-3 h-3" />
                      </Button>
                      <Button 
                        variant={fontSize === 'medium' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFontSize('medium')}
                      >
                        <Type className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant={fontSize === 'large' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFontSize('large')}
                      >
                        <Type className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Tipo de Fonte</h4>
                    <div className="flex gap-2">
                      <Button 
                        variant={fontFamily === 'sans' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFontFamily('sans')}
                        className="flex-1"
                      >
                        Sans
                      </Button>
                      <Button 
                        variant={fontFamily === 'serif' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFontFamily('serif')}
                        className="flex-1 font-serif"
                      >
                        Serif
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Números dos Versículos</span>
                    <Switch
                      checked={showVerseNumbers}
                      onCheckedChange={setShowVerseNumbers}
                    />
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Navegação */}
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePreviousChapter}
              disabled={!currentBook || (currentBook.id === books[0].id && selectedChapter === 1)}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <span className="text-sm text-slate-600 min-w-[100px] text-center">
              Capítulo {selectedChapter} de {currentBook?.chapters || '-'}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNextChapter}
              disabled={!currentBook || (currentBook.id === books[books.length - 1].id && selectedChapter === currentBook.chapters)}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>


        </div>

        {/* Conteúdo */}
        <Card className="border-0 shadow-sm min-h-[600px]">
          <CardContent className="p-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <BookOpen className="w-16 h-16 mb-4 text-red-400" />
                <p className="text-lg mb-2">Erro ao carregar capítulo</p>
                <p className="text-sm text-slate-600">{error.message}</p>

              </div>
            ) : chapterData?.verses?.length > 0 ? (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">
                  {currentBook?.name?.toUpperCase()} {selectedChapter}
                </h2>
                
                <div className={`space-y-3 text-slate-800 leading-relaxed ${getFontSizeClass()} ${getFontFamilyClass()}`}>
                  {chapterData.verses
                    .filter(verse => !singleVerseView || verse.number === singleVerseView)
                    .map((verse) => {
                      const highlight = getVerseHighlight(verse.number);
                      const highlightClass = highlight ? highlightColors.find(h => h.color === highlight)?.class : '';
                      const isSelected = selectedVersesForActions.includes(verse.number);
                      
                      const hasMyAnnotations = annotations?.myAnnotations?.some(a => 
                        a.verse_numbers.includes(verse.number)
                      ) || false;
                      
                      const hasPublicAnnotations = annotations?.publicAnnotations?.some(a => 
                        a.verse_numbers.includes(verse.number)
                      ) || false;
                      
                      const myAnnotationsCount = annotations?.myAnnotations?.filter(a => 
                        a.verse_numbers.includes(verse.number)
                      ).length || 0;
                      
                      const publicAnnotationsCount = annotations?.publicAnnotations?.filter(a => 
                        a.verse_numbers.includes(verse.number)
                      ).length || 0;
                      
                      return (
                        <div key={verse.number} className="relative group">
                          <p 
                            id={`verse-${verse.number}`}
                            onClick={() => handleVerseClick(verse.number)}
                            className={`cursor-pointer p-2 rounded transition-colors ${highlightClass} ${
                              isSelected ? 'ring-2 ring-amber-500 bg-amber-50' : 'hover:bg-slate-50'
                            }`}
                          >
                            {showVerseNumbers && (
                              <span className="font-bold text-slate-400 mr-2 text-sm">{verse.number}</span>
                            )}
                            {verse.text}
                          </p>
                          
                          {(hasMyAnnotations || hasPublicAnnotations) && (
                            <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {hasMyAnnotations && (
                                <Badge 
                                  variant="secondary" 
                                  className="text-xs cursor-pointer hover:bg-slate-300"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleViewAnnotations(verse.number, 'my');
                                  }}
                                >
                                  <FileText className="w-3 h-3 mr-1" />
                                  Minha {myAnnotationsCount > 1 && `(${myAnnotationsCount})`}
                                </Badge>
                              )}
                              
                              {hasPublicAnnotations && (
                                <Badge 
                                  variant="outline" 
                                  className="text-xs cursor-pointer hover:bg-slate-50"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleViewAnnotations(verse.number, 'public');
                                  }}
                                >
                                  <Eye className="w-3 h-3 mr-1" />
                                  Pública {publicAnnotationsCount > 1 && `(${publicAnnotationsCount})`}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>

                {singleVerseView && (
                  <div className="flex justify-center mt-6">
                    <Button
                      onClick={() => setSingleVerseView(null)}
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4" />
                      Ver Capítulo Inteiro
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <BookOpen className="w-16 h-16 mb-4" />
                <p className="text-lg">Nenhum versículo encontrado.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dialog de Seleção */}
        <Dialog open={showBookDialog} onOpenChange={setShowBookDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {dialogView === 'book' ? 'Selecionar Livro' : 
                 dialogView === 'chapter' ? `Selecionar Capítulo de ${currentBook?.name}` :
                 `Selecionar Versículo de ${currentBook?.name} ${selectedChapter}`}
              </DialogTitle>
              <DialogDescription>
                {dialogView === 'book' ? 'Encontre o livro da Bíblia' : 
                 dialogView === 'chapter' ? 'Escolha o capítulo para ler' :
                 'Escolha um versículo específico ou veja o capítulo completo'}
              </DialogDescription>
            </DialogHeader>
            
            {dialogView === 'book' && (
              <div>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Buscar livro..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="max-h-[400px] overflow-y-auto space-y-4 pr-2">
                  <div>
                    <Badge className="mb-2 bg-blue-100 text-blue-800">Antigo Testamento</Badge>
                    <div className="grid grid-cols-2 gap-2">
                      {oldTestamentBooks.map(book => (
                        <button
                          key={book.id}
                          onClick={() => handleBookSelect(book.id)}
                          className={`text-left px-3 py-2 rounded text-sm transition-colors ${
                            selectedBookId === book.id 
                              ? 'bg-amber-100 text-amber-800 font-medium' 
                              : 'hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          {book.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Badge className="mb-2 bg-purple-100 text-purple-800">Novo Testamento</Badge>
                    <div className="grid grid-cols-2 gap-2">
                      {newTestamentBooks.map(book => (
                        <button
                          key={book.id}
                          onClick={() => handleBookSelect(book.id)}
                          className={`text-left px-3 py-2 rounded text-sm transition-colors ${
                            selectedBookId === book.id 
                              ? 'bg-amber-100 text-amber-800 font-medium' 
                              : 'hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          {book.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {dialogView === 'chapter' && (
              <div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDialogView('book')}
                  className="mb-3"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Voltar para livros
                </Button>
                <div className="grid grid-cols-5 gap-2 max-h-[400px] overflow-y-auto pr-2">
                  {Array.from({ length: currentBook?.chapters || 0 }, (_, i) => i + 1).map(ch => (
                    <button
                      key={ch}
                      onClick={() => handleChapterSelect(ch)}
                      className={`p-3 rounded border text-center transition-colors ${
                        selectedChapter === ch
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-white hover:bg-slate-50 border-slate-200'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {dialogView === 'verse' && chapterData?.verses && (
              <div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDialogView('chapter')}
                  className="mb-3"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Voltar para capítulos
                </Button>
                
                <Button
                  onClick={handleViewFullChapter}
                  className="w-full mb-4 bg-amber-500 hover:bg-amber-600 text-white"
                >
                  Ver Capítulo Completo
                </Button>

                <div className="grid grid-cols-5 gap-2 max-h-[300px] overflow-y-auto pr-2 mb-4">
                  {chapterData.verses.map((verse) => (
                    <button
                      key={verse.number}
                      onClick={() => handleVerseSelect(verse.number)}
                      className="p-3 rounded border text-center transition-colors bg-white hover:bg-slate-50 border-slate-200"
                    >
                      {verse.number}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-4 border-t">
                  <input
                    type="checkbox"
                    id="skipVerseSelection"
                    checked={skipVerseSelection}
                    onChange={(e) => handleSkipVerseSelectionChange(e.target.checked)}
                    className="w-4 h-4 text-amber-500 border-slate-300 rounded focus:ring-amber-500"
                  />
                  <label htmlFor="skipVerseSelection" className="text-sm text-slate-600 cursor-pointer">
                    Não mostrar mais esta etapa (ir direto para capítulo completo)
                  </label>
                </div>
              </div>
            )}

          </DialogContent>
        </Dialog>

        {/* Barra de Ações de Versículos */}
        {selectedVersesForActions.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50 p-4 pb-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-slate-800">
                    Versículos Selecionados
                  </h3>
                  <p className="text-sm text-slate-600">{formatVerseRange()}</p>
                </div>
                <button 
                  onClick={() => setSelectedVersesForActions([])} 
                  className="p-1 rounded-full hover:bg-slate-100"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <div className="col-span-2 md:col-span-4 mb-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Highlighter className="w-4 h-4 text-slate-600" />
                    <span className="text-xs font-medium text-slate-700">Destacar</span>
                  </div>
                  <div className="flex gap-2 justify-center">
                    {highlightColors.map(({ color, class: colorClass }) => (
                      <button
                        key={color}
                        onClick={() => handleHighlight(color)}
                        className={`w-10 h-10 rounded-full ${colorClass} border-2 border-slate-200 hover:border-slate-400 transition-all`}
                      />
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleCopyVerses}
                  className="flex flex-col items-center gap-1 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors text-slate-700"
                >
                  <Copy className="w-5 h-5" />
                  <span className="text-xs font-medium">Copiar</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex flex-col items-center gap-1 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors text-slate-700"
                >
                  <Share2 className="w-5 h-5" />
                  <span className="text-xs font-medium">Compartilhar</span>
                </button>

                <button
                  onClick={handleAnnotate}
                  className="flex flex-col items-center gap-1 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors text-slate-700"
                >
                  <FileText className="w-5 h-5" />
                  <span className="text-xs font-medium">Anotar</span>
                </button>

                <button
                  onClick={() => setSelectedVersesForActions([])}
                  className="flex flex-col items-center gap-1 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors text-slate-700"
                >
                  <X className="w-5 h-5" />
                  <span className="text-xs font-medium">Limpar</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Anotação */}
        {showAnnotationModal && (
          <AnnotationModal
            bookId={selectedBookId}
            bookName={currentBook?.name}
            chapterNumber={selectedChapter}
            verseNumbers={annotationToEdit?.verse_numbers || selectedVersesForActions}
            userEmail={user?.email}
            mode={annotationToEdit ? 'edit' : 'create'}
            existingAnnotation={annotationToEdit}
            onAnnotationSaved={handleAnnotationSaved}
            onClose={() => {
              setShowAnnotationModal(false);
              setAnnotationToEdit(null);
              if (!annotationToEdit) {
                setSelectedVersesForActions([]);
              }
            }}
          />
        )}

        {/* Modal de Visualização de Anotações */}
        {showViewAnnotationsModal && (
          <ViewAnnotationsModal
            open={showViewAnnotationsModal}
            onClose={() => {
              setShowViewAnnotationsModal(false);
              setSelectedAnnotationsForView([]);
              setSelectedVerseForAnnotations(null);
            }}
            annotations={selectedAnnotationsForView}
            verseNumbers={[selectedVerseForAnnotations]}
            bookName={currentBook?.name}
            chapterNumber={selectedChapter}
            userEmail={user?.email}
            onEdit={handleEditAnnotation}
            onDelete={handleDeleteAnnotation}
          />
        )}
      </div>
    </SpiritualLayout>
  );
}