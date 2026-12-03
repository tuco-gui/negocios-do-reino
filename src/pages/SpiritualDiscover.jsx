import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, BookOpen, Video, Church, Users } from "lucide-react";
import { createPageUrl } from "@/utils";
import SpiritualLayout from "@/components/layout/SpiritualLayout";

const discoverCategories = [
  {
    title: "Bíblia",
    icon: BookOpen,
    href: "Bible",
    color: "bg-gradient-to-br from-amber-500 to-amber-600"
  },
  {
    title: "Devocional Diário",
    icon: BookOpen,
    href: "SpiritualHome",
    color: "bg-gradient-to-br from-blue-500 to-blue-600"
  },
  {
    title: "Planos",
    icon: BookOpen,
    href: "DevotionalPlans",
    color: "bg-gradient-to-br from-purple-500 to-purple-600"
  },
  {
    title: "Vídeos",
    icon: Video,
    href: "SpiritualVideos",
    color: "bg-gradient-to-br from-teal-500 to-teal-600"
  },
  {
    title: "Igreja Sobrenatural",
    icon: Church,
    href: "About",
    color: "bg-gradient-to-br from-orange-500 to-orange-600"
  },
  {
    title: "Parceiros",
    icon: Users,
    href: "BusinessDirectory",
    color: "bg-gradient-to-br from-green-500 to-green-600"
  }
];

const featuredContent = [
  {
    title: "Desenvolva o Hábito Diário de ler a Bíblia com um Plano Anual",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    href: "DevotionalPlans"
  },
  {
    title: "Fé no Empreendedorismo",
    image: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=600",
    color: "bg-gradient-to-br from-amber-500 to-orange-600",
    href: "Blog"
  },
  {
    title: "Ansiedade",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600",
    color: "bg-gradient-to-br from-pink-500 to-rose-600",
    href: "DevotionalPlans"
  },
  {
    title: "Relacionamentos",
    image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=600",
    color: "bg-gradient-to-br from-purple-500 to-purple-600",
    href: "DevotionalPlans"
  },
  {
    title: "Promessas para a Vida Diária",
    image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600",
    color: "bg-gradient-to-br from-emerald-500 to-green-600",
    href: "DevotionalPlans"
  }
];

export default function SpiritualDiscover() {
  return (
    <SpiritualLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Descubra</h1>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input 
              placeholder="Pesquisar"
              className="pl-12 h-14 text-lg bg-white"
            />
          </div>
        </div>

        {/* Category Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-8 max-w-2xl">
          {discoverCategories.map((category) => (
            <Link key={category.title} to={createPageUrl(category.href)}>
              <Button 
                variant="outline"
                className="w-full h-20 justify-start gap-3 bg-slate-100 hover:bg-slate-200 border-0"
              >
                <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-slate-800">{category.title}</div>
                </div>
              </Button>
            </Link>
          ))}
        </div>

        {/* Featured Content */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link to={createPageUrl(featuredContent[0].href)}>
              <Card className="overflow-hidden hover:shadow-xl transition-all">
                <div className="relative h-64 md:h-80">
                  <img 
                    src={featuredContent[0].image}
                    alt={featuredContent[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h2 className="text-white text-2xl font-bold">
                      {featuredContent[0].title}
                    </h2>
                  </div>
                </div>
              </Card>
            </Link>
          </motion.div>

          {/* Content Grid */}
          <div className="grid grid-cols-2 gap-4">
            {featuredContent.slice(1).map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={createPageUrl(item.href)}>
                  <Card className="overflow-hidden hover:shadow-xl transition-all h-48">
                    <div className="relative h-full">
                      <img 
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 ${item.color} opacity-60`} />
                      <div className="absolute inset-0 flex items-center justify-center p-4">
                        <h3 className="text-white text-lg font-bold text-center">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SpiritualLayout>
  );
}