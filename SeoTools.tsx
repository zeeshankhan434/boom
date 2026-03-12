import React, { useState } from "react";
import { Button, Input, Textarea } from "@/components/Shared";
import { useToast } from "@/hooks/use-toast";

export function MetaTagGenerator() {
  const [t, setT] = useState("My Awesome Site");
  const [d, setD] = useState("Description of my site.");
  const [k, setK] = useState("tools, dev, online");
  
  const code = `<meta name="title" content="${t}">\n<meta name="description" content="${d}">\n<meta name="keywords" content="${k}">`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <Input placeholder="Title" value={t} onChange={e=>setT(e.target.value)} />
        <Textarea placeholder="Description" value={d} onChange={e=>setD(e.target.value)} className="h-24" />
        <Input placeholder="Keywords" value={k} onChange={e=>setK(e.target.value)} />
      </div>
      <div>
        <Textarea value={code} readOnly className="h-full min-h-[200px] font-mono bg-secondary" />
      </div>
    </div>
  );
}

export function OpenGraphGenerator() {
  const [t, setT] = useState("Article Title");
  const [d, setD] = useState("Article description");
  const [i, setI] = useState("https://example.com/img.jpg");
  
  const code = `<meta property="og:title" content="${t}" />\n<meta property="og:description" content="${d}" />\n<meta property="og:image" content="${i}" />\n<meta property="og:type" content="website" />`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <Input placeholder="og:title" value={t} onChange={e=>setT(e.target.value)} />
        <Textarea placeholder="og:description" value={d} onChange={e=>setD(e.target.value)} className="h-24" />
        <Input placeholder="og:image URL" value={i} onChange={e=>setI(e.target.value)} />
      </div>
      <div>
        <Textarea value={code} readOnly className="h-full min-h-[200px] font-mono bg-secondary" />
      </div>
    </div>
  );
}

export function KeywordDensity() {
  const [text, setText] = useState("");
  const [kw, setKw] = useState("");
  const [res, setRes] = useState<string | null>(null);

  const check = () => {
    if(!text || !kw) return;
    const words = text.toLowerCase().split(/\W+/).filter(w=>w.length>0).length;
    const matches = (text.toLowerCase().match(new RegExp(kw.toLowerCase(), 'g')) || []).length;
    setRes(`Keyword "${kw}" appears ${matches} times.\nTotal words: ${words}\nDensity: ${((matches/words)*100).toFixed(2)}%`);
  };

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <Textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste text here..." />
      <div className="flex gap-4">
        <Input value={kw} onChange={e=>setKw(e.target.value)} placeholder="Keyword to check" />
        <Button onClick={check}>Analyze</Button>
      </div>
      {res && <pre className="p-4 bg-secondary rounded-xl mt-4 border border-border whitespace-pre-wrap">{res}</pre>}
    </div>
  );
}

export function WebsiteSpeed() {
  return (
    <div className="max-w-xl mx-auto space-y-6 text-center">
      <Input placeholder="https://example.com" />
      <Button className="w-full">Analyze Performance</Button>
      <div className="p-6 glass-panel rounded-2xl text-muted-foreground text-sm border-dashed">
        Note: Browser-based speed checks are inaccurate due to CORS. This tool typically requires a backend proxy.
      </div>
    </div>
  );
}

export function BrokenLinkChecker() {
  return (
    <div className="max-w-xl mx-auto space-y-6 text-center">
      <Input placeholder="https://example.com" />
      <Button className="w-full">Scan Links</Button>
      <div className="p-6 glass-panel rounded-2xl text-muted-foreground text-sm border-dashed">
        Note: CORS prevents browsers from scraping external sites directly. Real implementation requires a backend crawler.
      </div>
    </div>
  );
}

// Stubs for rest
export function RobotsTxt() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Robots.txt logic</div> }
export function SitemapGenerator() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Sitemap.xml logic</div> }
