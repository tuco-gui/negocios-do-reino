import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { community } from '@/api/communityClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Search, 
  Filter, 
  BookOpen,
  Play,
  FileText,
  Grid,
  List
} from "lucide-react";
import CourseCard from "@/components/cards/CourseCard";
import { createPageUrl } from "@/utils";

const categories = [
  { value: 'all', label: 'Todos' },
  { value: 'financas', label: 'Finanças' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'lideranca', label: 'Liderança' },
  { value: 'gestao', label: 'Gestão' },
  { value: 'fe_proposito', label: 'Fé & Propósito' },
  { value: 'vendas', label: 'Vendas' },
  { value: 'desenvolvimento_pessoal', label: 'Desenvolvimento Pessoal' },
  { value: 'relacionamentos', label: 'Relacionamentos' },
];

const types = [
  { value: 'all', label: 'Todos', icon: BookOpen },
  { value: 'video', label: 'Vídeo', icon: Play },
  { value: 'pdf', label: 'PDF', icon: FileText },
  { value: 'mixed', label: 'Misto', icon: BookOpen },
];

export default function Courses() {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const loadUser = async () => {
      const userData = await community.auth.me();
      setUser(userData);
      
      const profiles = await community.entities.UserProfile.filter({ user_email: userData.email });
      if (profiles.length > 0) {
        setUserProfile(profiles[0]);
      }
    };
    loadUser();
  }, []);

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['courses'],
    queryFn: () => community.entities.Course.filter({ is_published: true }, '-created_date'),
  });

  const { data: enrollments = [] } = useQuery({
    queryKey: ['enrollments', user?.email],
    queryFn: () => community.entities.Enrollment.filter({ user_email: user?.email }),
    enabled: !!user?.email
  });

  const isPremium = userProfile?.membership_type === 'premium';

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesType = selectedType === 'all' || course.type === selectedType;
    const matchesFree = !showFreeOnly || course.is_free;
    
    return matchesSearch && matchesCategory && matchesType && matchesFree;
  });

  const getEnrollmentForCourse = (courseId) => {
    return enrollments.find(e => e.course_id === courseId);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
              Biblioteca de Cursos
            </h1>
            <p className="text-slate-500">
              Encontre cursos para desenvolver você e seu negócio
            </p>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-4 mb-6"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Buscar cursos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
              {categories.slice(0, 5).map(cat => (
                <Button
                  key={cat.value}
                  variant={selectedCategory === cat.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.value)}
                  className={selectedCategory === cat.value ? 'bg-amber-500 hover:bg-amber-600' : ''}
                >
                  {cat.label}
                </Button>
              ))}
            </div>

            {/* View Toggle */}
            <div className="flex gap-1 border rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">Tipo:</span>
              <Tabs value={selectedType} onValueChange={setSelectedType}>
                <TabsList className="h-8">
                  {types.map(type => (
                    <TabsTrigger key={type.value} value={type.value} className="h-7 text-xs">
                      <type.icon className="w-3 h-3 mr-1" />
                      {type.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>

            <Button
              variant={showFreeOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFreeOnly(!showFreeOnly)}
              className={showFreeOnly ? 'bg-green-500 hover:bg-green-600' : ''}
            >
              Apenas Gratuitos
            </Button>

            <div className="ml-auto text-sm text-slate-500">
              {filteredCourses.length} curso(s) encontrado(s)
            </div>
          </div>
        </motion.div>

        {/* Courses Grid */}
        {isLoading ? (
          <div className={`grid ${viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-6`}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm">
                <Skeleton className="h-40" />
                <div className="p-4">
                  <Skeleton className="h-5 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-600 mb-2">Nenhum curso encontrado</h3>
            <p className="text-slate-400">Tente ajustar os filtros ou buscar por outro termo</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`grid ${viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-6`}
          >
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={createPageUrl(`CourseDetail?id=${course.id}`)}>
                  <CourseCard 
                    course={course}
                    enrollment={getEnrollmentForCourse(course.id)}
                    isPremiumUser={isPremium}
                  />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}