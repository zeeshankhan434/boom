import React from "react";
import { Link } from "wouter";
import { ChevronLeft } from "lucide-react";
import { AdPlaceholder } from "./Shared";
import { useSeo } from "@/hooks/use-seo";
import { motion } from "framer-motion";

interface ToolLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function ToolLayout({ title, description, children }: ToolLayoutProps) {
  useSeo(`${title} - Free Online Tool | DevTools Hub`, description);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
    >
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group">
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Tools
      </Link>
      
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1>
        <p className="text-muted-foreground text-lg max-w-3xl">{description}</p>
      </div>
      
      <div className="mb-12">
        {children}
      </div>
      
      <div className="mt-16 pt-8 border-t border-border">
        <AdPlaceholder />
      </div>
    </motion.div>
  );
}
