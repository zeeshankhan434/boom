import React, { useState } from "react";
import { Link, useSearch } from "wouter";
import { Navbar, Footer, Input } from "@/components/Shared";
import { toolsRegistry, categories } from "@/lib/registry";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { useSeo } from "@/hooks/use-seo";

export default function Home() {
  const [query, setQuery] = useState("");
  const searchString = useSearch();
  const catParam = new URLSearchParams(searchString).get('cat');
  
  useSeo("DevTools Hub - 50 Free Online Developer Tools", "The ultimate collection of 50 free online tools for developers. Format JSON, minify CSS, generate hashes, and more.");

  const filteredTools = toolsRegistry.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(query.toLowerCase()) || t.description.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = catParam ? t.category === catParam : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/30">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero */}
        <section className="pt-24 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight"
            >
              Supercharge your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">workflow.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground"
            >
              50 carefully crafted, lightning-fast tools for developers. <br className="hidden md:block"/> No ads blocking content, no backend tracking. Pure browser power.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
              className="max-w-xl mx-auto relative group"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
                placeholder="Search for a tool... (e.g., JSON formatter)" 
                className="pl-12 py-4 text-lg rounded-2xl shadow-xl shadow-black/20 border-border/50 bg-card/80 backdrop-blur-md"
              />
            </motion.div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-12 px-4 max-w-7xl mx-auto">
          {categories.map(cat => {
            const catTools = filteredTools.filter(t => t.category === cat);
            if (catTools.length === 0) return null;

            return (
              <div key={cat} className="mb-16">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full inline-block"></span>
                  {cat}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {catTools.map(tool => (
                    <Link key={tool.id} href={`/tools/${tool.id}`}>
                      <div className="glass-panel p-6 rounded-2xl group hover:border-primary/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 cursor-pointer h-full flex flex-col">
                        <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-4 border border-border/50">
                          <tool.icon size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{tool.name}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{tool.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          
          {filteredTools.length === 0 && (
            <div className="text-center py-24 text-muted-foreground">
              <Search size={48} className="mx-auto mb-4 opacity-20" />
              <p className="text-xl">No tools found matching your criteria.</p>
            </div>
          )}
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
