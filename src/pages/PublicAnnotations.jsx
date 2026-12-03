import React, { useState } from 'react';
import { supabase } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, User, Clock, BookOpen, FileText } from "lucide-react";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import SpiritualLayout from "@/components/layout/SpiritualLayout";
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from "@/utils";

const books = [
  { id: "GEN", name: "Gênesis", testament: "old" },
  { id: "EXO", name: "Êxodo", testament: "old" },
  { id: "LEV", name: "Levítico", testament: "old" },
  { id: "NUM", name: "Números", testament: "old" },
  { id: "DEU", name: "Deuteronômio", testament: "old" },
  { id: "JOS", name: "Josué", testament: "old" },
  { id: "JDG", name: "Juízes", testament: "old" },
  { id: "RUT", name: "Rute", testament: "old" },
  { id: "1SA", name: "1 Samuel", testament: "old" },
  { id: "2SA", name: "2 Samuel", testament: "old" },
  { id: "1KI", name: "1 Reis", testament: "old" },
  { id: "2KI", name: "2 Reis", testament: "old" },
  { id: "1CH", name: "1 Crônicas", testament: "old" },
  { id: "2CH", name: "2 Crônicas", testament: "old" },
  { id: "EZR", name: "Esdras", testament: "old" },
  { id: "NEH", name: "Neemias", testament: "old" },
  { id: "EST", name: "Ester", testament: "old" },
  { id: "JOB", name: "Jó", testament: "old" },
  { id: "PSA", name: "Salmos", testament: "old" },
  { id: "PRO", name: "Provérbios", testament: "old" },
  { id: "ECC", name: "Eclesiastes", testament: "old" },
  { id: "SNG", name: "Cantares", testament: "old" },
  { id: "ISA", name: "Isaías", testament: "old" },
  { id: "JER", name: "Jeremias", testament: "old" },
  { id: "LAM", name: "Lamentações", testament: "old" },
  { id: "EZK", name: "Ezequiel", testament: "old" },
  { id: "DAN", name: "Daniel", testament: "old" },
  { id: "HOS", name: "Oséias", testament: "old" },
  { id: "JOL", name: "Joel", testament: "old" },
  { id: "AMO", name: "Amós", testament: "old" },
  { id: "OBA", name: "Obadias", testament: "old" },
  { id: "JON", name: "Jonas", testament: "old" },
  { id: "MIC", name: "Miquéias", testament: "old" },
  { id: "NAM", name: "Naum", testament: "old" },
  { id: "HAB", name: "Habacuque", testament: "old" },
  { id: "ZEP", name: "Sofonias", testament: "old" },
  { id: "HAG", name: "Ageu", testament: "old" },
  { id: "ZEC", name: "Zacarias", testament: "old" },
  { id: "MAL", name: "Malaquias", testament: "old" },
  { id: "MAT", name: "Mateus", testament: "new" },
  { id: "MRK", name: "Marcos", testament: "new" },
  { id: "LUK", name: "Lucas", testament: "new" },
  { id: "JHN", name: "João", testament: "new" },
  { id: "ACT", name: "Atos", testament: "new" },
  { id: "ROM", name: "Romanos", testament: "new" },
  { id: "1CO", name: "1 Coríntios", testament: "new" },
  { id: "2CO", name: "2 Coríntios", testament: "new" },
  { id: "GAL", name: "Gálatas", testament: "new" },
  { id: "EPH", name: "Efésios", testament: "new" },
  { id: "PHP", name: "Filipenses", testament: "new" },
  { id: "COL", name: "Colossenses", testament: "new" },
  { id: "1TH", name: "1 Tessalonicenses", testament: "new" },
  { id: "2TH", name: "2 Tessalonicenses", testament: "new" },
  { id: "1TI", name: "1 Timóteo", testament: "new" },
  { id: "2TI", name: "2 Timóteo", testament: "new" },
  { id: "TIT", name: "Tito", testament: "new" },
  { id: "PHM", name: "Filemom", testament: "new" },
  { id: "HEB", name: "Hebreus", testament: "new" },
  { id: "JAS", name: "Tiago", testament: "new" },
  { id: "1PE", name: "1 Pedro", testament: "new" },
  { id: "2PE", name: "2 Pedro", testament: "new" },
  { id: "1JN", name: "1 João", testament: "new" },
  { id: "2JN", name: "2 João", testament: "new" },
  { id: "3JN", name: "3 João", testament: "new" },
  { id: "JUD", name: "Judas", testament: "new" },
  { id: "REV", name: "Apocalipse", testament: "new" }
];

export default function PublicAnnotations() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTestament, setSelectedTestament] = useState("all");
  const [selectedBook, setSelectedBook] = useState("all");

  const { data: annotations = [], isLoading } = useQuery({
    queryKey: ['publicAnnotations'],
    queryFn: async () => {const {data,error}=await supabase.rpc('public_bible_notes');if(error)throw error;return data||[];}
  });

  const filteredAnnotations = annotations.filter(annotation => {
    const book = books.find(b => b.id === annotation.book_id);
    
    const matchesSearch = !searchTerm || 
      annotation.annotation_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      annotation.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book?.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTestament = selectedTestament === 'all' || book?.testament === selectedTestament;
    const matchesBook = selectedBook === 'all' || annotation.book_id === selectedBook;
    
    return matchesSearch && matchesTestament && matchesBook;
  });

  const getBookName = (bookId) => {
    return books.find(b => b.id === bookId)?.name || bookId;
  };

  const formatVerseRange = (annotation) => {
    const bookName = getBookName(annotation.book_id);
    if (annotation.verse_numbers.length === 1) {
      return `${bookName} ${annotation.chapter_number}:${annotation.verse_numbers[0]}`;
    }
    const sorted = [...annotation.verse_numbers].sort((a, b) => a - b);
    return `${bookName} ${annotation.chapter_number}:${sorted[0]}-${sorted[sorted.length - 1]}`;
  };

  const handleViewContext = (annotation) => {
    const params = new URLSearchParams({
      book: annotation.book_id,
      chapter: annotation.chapter_number
    });
    navigate(createPageUrl('Bible') + '?' + params.toString());
  };

  return (
    <SpiritualLayout>
      <div className="max-w-6xl mx-auto p-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Anotações Públicas</h1>
          <p className="text-slate-600">Explore reflexões compartilhadas pela comunidade</p>
        </div>

        {/* Filtros */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Buscar anotações..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>

              <Select value={selectedTestament} onValueChange={setSelectedTestament}>
                <SelectTrigger>
                  <SelectValue placeholder="Testamento" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Testamentos</SelectItem>
                  <SelectItem value="old">Antigo Testamento</SelectItem>
                  <SelectItem value="new">Novo Testamento</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedBook} onValueChange={setSelectedBook}>
                <SelectTrigger>
                  <SelectValue placeholder="Livro" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Livros</SelectItem>
                  {books.map(book => (
                    <SelectItem key={book.id} value={book.id}>
                      {book.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Anotações */}
        {isLoading ? (
          <div className="text-center py-20">
            <p className="text-slate-500">Carregando anotações...</p>
          </div>
        ) : filteredAnnotations.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <p className="text-lg font-medium text-slate-700">Nenhuma anotação encontrada</p>
            <p className="text-sm text-slate-500 mt-2">
              {searchTerm || selectedTestament !== 'all' || selectedBook !== 'all'
                ? 'Tente ajustar os filtros de busca'
                : 'Seja o primeiro a compartilhar uma reflexão pública'}
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredAnnotations.map((annotation) => (
              <Card key={annotation.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                        <User className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">
                          {annotation.user_email.split('@')[0]}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Clock className="w-3 h-3" />
                          {format(new Date(annotation.created_date), "dd 'de' MMM 'de' yyyy", { locale: ptBR })}
                        </div>
                      </div>
                    </div>
                    
                    <Badge variant="outline" className="text-xs">
                      {formatVerseRange(annotation)}
                    </Badge>
                  </div>

                  <p className="text-slate-700 leading-relaxed mb-4 whitespace-pre-wrap">
                    {annotation.annotation_text}
                  </p>

                  <div className="flex items-center gap-2">
                    {annotation.verse_numbers.sort((a, b) => a - b).map((verseNum) => (
                      <Badge key={verseNum} variant="secondary" className="text-xs font-mono">
                        v.{verseNum}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewContext(annotation)}
                      className="flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4" />
                      Ver Contexto na Bíblia
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </SpiritualLayout>
  );
}