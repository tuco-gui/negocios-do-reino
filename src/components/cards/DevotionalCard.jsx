import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, Heart } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const categoryLabels = {
  fe: "Fé",
  trabalho: "Trabalho",
  familia: "Família",
  proposito: "Propósito",
  gratidao: "Gratidão",
  perseveranca: "Perseverança",
  sabedoria: "Sabedoria",
  prosperidade: "Prosperidade"
};

const categoryColors = {
  fe: "bg-purple-100 text-purple-700",
  trabalho: "bg-blue-100 text-blue-700",
  familia: "bg-pink-100 text-pink-700",
  proposito: "bg-amber-100 text-amber-700",
  gratidao: "bg-green-100 text-green-700",
  perseveranca: "bg-orange-100 text-orange-700",
  sabedoria: "bg-indigo-100 text-indigo-700",
  prosperidade: "bg-emerald-100 text-emerald-700"
};

export default function DevotionalCard({ devotional, onClick, featured = false }) {
  const formattedDate = devotional.publish_date 
    ? format(new Date(devotional.publish_date), "d 'de' MMMM", { locale: ptBR })
    : '';

  if (featured) {
    return (
      <Card 
        className="group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl bg-gradient-to-br from-amber-50 via-white to-amber-50 border-amber-200"
        onClick={onClick}
      >
        <CardContent className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge className={categoryColors[devotional.category] || "bg-slate-100 text-slate-700"}>
              {categoryLabels[devotional.category]}
            </Badge>
            <span className="text-sm text-slate-500 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 group-hover:text-amber-600 transition-colors">
            {devotional.title}
          </h2>

          <blockquote className="border-l-4 border-amber-400 pl-4 py-2 mb-4 bg-amber-50/50 rounded-r-lg">
            <p className="text-slate-700 italic text-lg">
              "{devotional.bible_verse}"
            </p>
            <cite className="text-sm text-amber-700 font-medium mt-2 block">
              — {devotional.bible_reference}
            </cite>
          </blockquote>

          <p className="text-slate-600 line-clamp-3 mb-4">
            {devotional.content}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-amber-100">
            <span className="text-sm text-slate-500">
              Por {devotional.author_name || "Equipe CS"}
            </span>
            <span className="text-amber-600 font-medium text-sm group-hover:underline">
              Ler devocional completo →
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <Badge 
              variant="secondary" 
              className={`text-xs ${categoryColors[devotional.category] || "bg-slate-100 text-slate-700"}`}
            >
              {categoryLabels[devotional.category]}
            </Badge>
          </div>
        </div>

        <h3 className="font-semibold text-slate-800 line-clamp-2 mb-2 group-hover:text-amber-600 transition-colors">
          {devotional.title}
        </h3>

        <p className="text-sm text-slate-500 line-clamp-2 mb-3">
          "{devotional.bible_verse}"
        </p>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{devotional.bible_reference}</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}