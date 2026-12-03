import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Edit, Trash2, User, Clock, Eye, EyeOff, FileText } from "lucide-react";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function ViewAnnotationsModal({ 
  open, 
  onClose, 
  annotations, 
  verseNumbers,
  bookName,
  chapterNumber,
  userEmail,
  onEdit,
  onDelete
}) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [annotationToDelete, setAnnotationToDelete] = useState(null);

  const formatVerseRange = () => {
    if (!verseNumbers || verseNumbers.length === 0) return '';
    if (verseNumbers.length === 1) {
      return `${bookName} ${chapterNumber}:${verseNumbers[0]}`;
    }
    const sorted = [...verseNumbers].sort((a, b) => a - b);
    return `${bookName} ${chapterNumber}:${sorted[0]}-${sorted[sorted.length - 1]}`;
  };

  const handleDeleteClick = (annotation) => {
    setAnnotationToDelete(annotation);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (annotationToDelete) {
      onDelete(annotationToDelete.id);
    }
    setShowDeleteConfirm(false);
    setAnnotationToDelete(null);
  };

  const sortedAnnotations = [...annotations].sort((a, b) => 
    new Date(b.created_date) - new Date(a.created_date)
  );

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-xl">
              Anotações - {formatVerseRange()}
            </DialogTitle>
            <p className="text-sm text-slate-600">
              {sortedAnnotations.length} {sortedAnnotations.length === 1 ? 'anotação encontrada' : 'anotações encontradas'}
            </p>
          </DialogHeader>

          <div className="overflow-y-auto flex-1 pr-2">
            {sortedAnnotations.length === 0 ? (
              <div className="text-center py-16 text-slate-500">
                <FileText className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                <p className="text-lg font-medium">Nenhuma anotação encontrada</p>
                <p className="text-sm mt-2">Seja o primeiro a anotar reflexões sobre estes versículos</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedAnnotations.map((annotation) => {
                  const isOwn = annotation.user_email === userEmail;
                  
                  return (
                    <div 
                      key={annotation.id}
                      className={`p-5 rounded-xl border-2 transition-all ${
                        isOwn 
                          ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 hover:border-amber-300' 
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Header da Anotação */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            isOwn ? 'bg-amber-200' : 'bg-slate-200'
                          }`}>
                            <User className="w-5 h-5 text-slate-700" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-slate-800">
                                {isOwn ? 'Você' : annotation.user_email.split('@')[0]}
                              </span>
                              {isOwn && (
                                <Badge variant="secondary" className="text-xs">
                                  Minha
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                              <Clock className="w-3 h-3" />
                              {format(new Date(annotation.created_date), "dd 'de' MMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {annotation.is_public ? (
                            <Badge variant="outline" className="text-xs flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              Pública
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="text-xs flex items-center gap-1">
                              <EyeOff className="w-3 h-3" />
                              Privada
                            </Badge>
                          )}
                          
                          {isOwn && (
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => onEdit(annotation)}
                                className="h-8 w-8 hover:bg-amber-200"
                                title="Editar anotação"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeleteClick(annotation)}
                                className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                                title="Excluir anotação"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Versículos Referenciados */}
                      <div className="mb-3">
                        <div className="flex flex-wrap gap-1">
                          {annotation.verse_numbers.sort((a, b) => a - b).map((verseNum) => (
                            <Badge 
                              key={verseNum} 
                              variant="outline" 
                              className="text-xs font-mono"
                            >
                              v.{verseNum}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Conteúdo da Anotação */}
                      <p className="text-slate-800 leading-relaxed whitespace-pre-wrap text-sm">
                        {annotation.annotation_text}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog de Confirmação de Exclusão */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir Anotação?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. A anotação será permanentemente removida
              {annotationToDelete?.is_public && ' e não estará mais visível para outros usuários'}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="bg-red-500 hover:bg-red-600"
            >
              Excluir Permanentemente
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}