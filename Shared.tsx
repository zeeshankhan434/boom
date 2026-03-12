import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Code2, Search, Menu, X, ChevronRight } from "lucide-react";
import { categories, toolsRegistry } from "@/lib/registry";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-x-0 border-t-0 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-background font-bold shadow-lg group-hover:shadow-primary/25 transition-all">
              <Code2 size={20} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              DevTools <span className="text-primary">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="relative group">
              <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                Categories <ChevronRight size={14} className="group-hover:rotate-90 transition-transform" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2 flex flex-col gap-1">
                {categories.map(c => (
                  <Link key={c} href={`/?cat=${encodeURIComponent(c)}`} className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors">
                    {c}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">All Tools</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-foreground p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-card border-b border-border px-4 py-4 space-y-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Categories</span>
            {categories.map(c => (
              <Link key={c} href={`/?cat=${encodeURIComponent(c)}`} onClick={() => setIsOpen(false)} className="px-3 py-2 text-sm text-foreground hover:bg-secondary rounded-lg">
                {c}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-24 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Code2 className="text-primary" size={24} />
          <span className="font-display font-bold text-lg">DevTools Hub</span>
        </div>
        <p className="text-muted-foreground text-sm text-center md:text-left">
          50 Free Online Developer Tools. Built for developers, by developers.
        </p>
        <div className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} DevTools Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export function AdPlaceholder() {
  return (
    <div className="w-full max-w-[728px] h-[90px] mx-auto bg-secondary/50 border border-border/50 rounded-xl flex items-center justify-center text-muted-foreground text-sm font-mono overflow-hidden relative group">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
      Advertisement
    </div>
  );
}

export function Button({ 
  children, variant = 'primary', className = '', ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }) {
  const base = "px-4 py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    primary: "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5",
    secondary: "bg-secondary text-foreground hover:bg-secondary/80",
    outline: "bg-transparent border-2 border-border text-foreground hover:border-primary/50 hover:bg-primary/5"
  };
  
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input 
      className="w-full px-4 py-2.5 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all scrollbar-custom"
      {...props}
    />
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea 
      className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-mono text-sm scrollbar-custom resize-y min-h-[150px]"
      {...props}
    />
  );
}
