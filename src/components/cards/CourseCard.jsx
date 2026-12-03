import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, BookOpen, Play, FileText, Star, Lock } from "lucide-react";

const categoryLabels = {
  financas: "Finanças",
  marketing: "Marketing",
  lideranca: "Liderança",
  gestao: "Gestão",
  fe_proposito: "Fé & Propósito",
  vendas: "Vendas",
  desenvolvimento_pessoal: "Desenvolvimento Pessoal",
  relacionamentos: "Relacionamentos"
};

const typeIcons = {
  pdf: FileText,
  video: Play,
  mixed: BookOpen
};

const typeLabels = {
  pdf: "PDF",
  video: "Vídeo",
  mixed: "Misto"
};

export default function CourseCard({ 
  course, 
  enrollment = null, 
  onClick,
  isPremiumUser = false,
  showProgress = true 
}) {
  const TypeIcon = typeIcons[course.type] || BookOpen;
  const isLocked = !course.is_free && !isPremiumUser;
  const progress = enrollment?.progress_percentage || 0;

  return (
    <Card 
      className={`group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${isLocked ? 'opacity-90' : ''}`}
      onClick={onClick}
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.thumbnail_url || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop"} 
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {course.is_free ? (
            <Badge className="bg-green-500 text-white border-0">Gratuito</Badge>
          ) : (
            <Badge className="bg-amber-500 text-white border-0">Premium</Badge>
          )}
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
            <TypeIcon className="w-3 h-3 mr-1" />
            {typeLabels[course.type]}
          </Badge>
        </div>

        {isLocked && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm">
            <div className="bg-white/90 rounded-full p-4">
              <Lock className="w-6 h-6 text-slate-700" />
            </div>
          </div>
        )}

        {/* Category */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs text-white/90 font-medium uppercase tracking-wider">
            {categoryLabels[course.category]}
          </span>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-slate-800 line-clamp-2 mb-2 group-hover:text-amber-600 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-sm text-slate-500 line-clamp-2 mb-3">
          {course.short_description || course.description}
        </p>

        <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
          {course.duration_minutes && (
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {Math.floor(course.duration_minutes / 60)}h {course.duration_minutes % 60}min
            </span>
          )}
          {course.lessons_count > 0 && (
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              {course.lessons_count} aulas
            </span>
          )}
        </div>

        {/* Instructor */}
        {course.instructor_name && (
          <div className="flex items-center gap-2 mb-3 pt-3 border-t">
            <img 
              src={course.instructor_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(course.instructor_name)}&background=random`}
              alt={course.instructor_name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-xs text-slate-600">{course.instructor_name}</span>
          </div>
        )}

        {/* Progress */}
        {showProgress && enrollment && progress > 0 && (
          <div className="pt-3 border-t">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Progresso</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-1.5" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}