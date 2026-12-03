import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";
import SpiritualLayout from "@/components/layout/SpiritualLayout";

const videoCategories = [
  {
    title: "Novo Testamento",
    videos: [
      {
        title: "Jesus - A Vida de Cristo",
        thumbnail: "https://img.youtube.com/vi/5Y8TDT4eKvk/maxresdefault.jpg",
        videoId: "5Y8TDT4eKvk",
        description: "A história completa de Jesus Cristo"
      },
      {
        title: "Mateus",
        thumbnail: "https://img.youtube.com/vi/3Dv4-n6OYGI/maxresdefault.jpg",
        videoId: "3Dv4-n6OYGI",
        description: "Resumo do Evangelho de Mateus"
      }
    ]
  },
  {
    title: "Antigo Testamento",
    videos: [
      {
        title: "Gênesis - A Criação",
        thumbnail: "https://img.youtube.com/vi/VhmlJBUIoLk/maxresdefault.jpg",
        videoId: "VhmlJBUIoLk",
        description: "A história da criação do mundo"
      }
    ]
  },
  {
    title: "Estudos Bíblicos",
    videos: [
      {
        title: "Como Estudar a Bíblia",
        thumbnail: "https://img.youtube.com/vi/8KAAFHcNR5g/maxresdefault.jpg",
        videoId: "8KAAFHcNR5g",
        description: "Métodos práticos para estudo bíblico"
      }
    ]
  }
];

export default function SpiritualVideos() {
  return (
    <SpiritualLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Vídeos</h1>

        {/* Video Categories */}
        <div className="space-y-10">
          {videoCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h2 className="text-2xl font-bold text-slate-800 mb-4">{category.title}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.videos.map((video, videoIndex) => (
                  <motion.div
                    key={video.videoId}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (categoryIndex * 0.1) + (videoIndex * 0.05) }}
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all cursor-pointer group">
                      <a 
                        href={`https://www.youtube.com/watch?v=${video.videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className="relative">
                          <img 
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                          />
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Play className="w-8 h-8 text-white fill-white" />
                            </div>
                          </div>
                          <Badge className="absolute top-3 right-3 bg-red-600 text-white">
                            YouTube
                          </Badge>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-bold text-slate-800 mb-2 line-clamp-2">{video.title}</h3>
                          <p className="text-sm text-slate-600 line-clamp-2">{video.description}</p>
                        </CardContent>
                      </a>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="max-w-md mx-auto bg-orange-50 rounded-lg p-8">
            <Play className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <p className="text-slate-600 mb-2">
              Mais vídeos serão adicionados em breve!
            </p>
            <p className="text-sm text-slate-500">
              Envie-nos sugestões de conteúdo que você gostaria de ver.
            </p>
          </div>
        </motion.div>
      </div>
    </SpiritualLayout>
  );
}