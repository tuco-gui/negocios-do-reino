import React, { useState, useEffect } from 'react';
import { community } from '@/api/communityClient';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { X, Save, Loader2 } from "lucide-react";
import toast from 'react-hot-toast';

export default function AnnotationModal({ 
  bookId, 
  bookName,
  chapterNumber, 
  verseNumbers, 
  onClose,
  userEmail,
  mode = 'create',
  existingAnnotation = null,
  onAnnotationSaved
}) {
  const [annotationText, setAnnotationText] = useState(existingAnnotation?.annotation_text || "");
  const [isPublic, setIsPublic] = useState(existingAnnotation?.is_public || false);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (mode === 'edit' && existingAnnotation) {
      setAnnotationText(existingAnnotation.annotation_text);
      setIsPublic(existingAnnotation.is_public);
    }
  }, [mode, existingAnnotation]);

  const createAnnotationMutation = useMutation({
    mutationFn: (data) => community.entities.BibleAnnotation.create(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['bibleAnnotations'] });
      toast.success('Anotação criada com sucesso!', { icon: '📝', duration: 3000 });
      if (onAnnotationSaved) onAnnotationSaved(data);
      onClose();
    },
    onError: () => {
      toast.error('Erro ao criar anotação. Tente novamente.');
    }
  });

  const updateAnnotationMutation = useMutation({
    mutationFn: ({ id, data }) => community.entities.BibleAnnotation.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bibleAnnotations'] });
      toast.success('Anotação atualizada!', { icon: '✏️', duration: 2000 });
      onClose();
    },
    onError: () => {
      toast.error('Erro ao atualizar anotação.');
    }
  });

  const handleSave = () => {
    if (!annotationText.trim()) {
      toast.error('Digite o texto da anotação');
      return;
    }

    if (mode === 'edit' && existingAnnotation) {
      updateAnnotationMutation.mutate({
        id: existingAnnotation.id,
        data: {
          annotation_text: annotationText,
          is_public: isPublic
        }
      });
    } else {
      createAnnotationMutation.mutate({
        user_email: userEmail,
        book_id: bookId,
        chapter_number: chapterNumber,
        verse_numbers: verseNumbers,
        annotation_text: annotationText,
        is_public: isPublic
      });
    }
  };

  const isPending = createAnnotationMutation.isPending || updateAnnotationMutation.isPending;

  const formatVerseRange = () => {
    if (verseNumbers.length === 0) return '';
    if (verseNumbers.length === 1) return `${bookName} ${chapterNumber}:${verseNumbers[0]}`;
    
    const sorted = [...verseNumbers].sort((a, b) => a - b);
    return `${bookName} ${chapterNumber}:${sorted[0]}-${sorted[sorted.length - 1]}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">
            {mode === 'edit' ? 'Editar Anotação' : 'Nova Anotação'}
          </h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm text-slate-600">
            {formatVerseRange()}
          </p>
        </div>

        <Textarea
          placeholder="Digite sua anotação..."
          value={annotationText}
          onChange={(e) => setAnnotationText(e.target.value)}
          className="min-h-[150px] mb-4"
        />

        <div className="flex items-center justify-between mb-4 p-3 bg-slate-50 rounded-lg">
          <div>
            <p className="text-sm font-medium text-slate-700">Tornar pública</p>
            <p className="text-xs text-slate-500">Outros usuários poderão ver esta anotação</p>
          </div>
          <Switch
            checked={isPublic}
            onCheckedChange={setIsPublic}
          />
        </div>

        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSave}
            disabled={!annotationText.trim() || isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {mode === 'edit' ? 'Atualizando...' : 'Salvando...'}
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                {mode === 'edit' ? 'Atualizar' : 'Salvar'}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}