import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import { createPageUrl } from "@/utils";

export default function SpiritualLayout({ children, showBackButton = true }) {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Volta para a página anterior no histórico
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Bar */}
      <div className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {showBackButton && (
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleBack}
                className="text-slate-600 hover:text-slate-800"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            )}
            <span className="font-semibold text-slate-800">Espiritual</span>
          </div>

          <Link to={createPageUrl("Home")}>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-slate-600 hover:text-slate-800"
            >
              <Home className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="min-h-screen">
        {children}
      </main>
    </div>
  );
}