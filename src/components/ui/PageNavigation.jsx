import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";
import { createPageUrl } from "@/utils";

export default function PageNavigation({ showBack = true, backTo = "Home", backLabel = "Voltar" }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      <Link to={createPageUrl("Home")}>
        <Button variant="outline" size="sm" className="gap-2">
          <Home className="w-4 h-4" />
          Início
        </Button>
      </Link>
      {showBack && backTo !== "Home" && (
        <Link to={createPageUrl(backTo)}>
          <Button variant="outline" size="sm" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            {backLabel}
          </Button>
        </Link>
      )}
    </div>
  );
}