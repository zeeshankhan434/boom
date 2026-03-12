import React, { useState, useRef } from "react";
import { Button, Textarea } from "@/components/Shared";
import { Play, Copy, Download, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import js from 'react-syntax-highlighter/dist/esm/languages/hljs/javascript';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import * as htmlToImage from 'html-to-image';

SyntaxHighlighter.registerLanguage('javascript', js);

export function HtmlMinifier() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const { toast } = useToast();

  const run = () => {
    // Basic HTML Minifier
    const minified = input
      .replace(/<!--[\s\S]*?-->/g, '') // remove comments
      .replace(/\s+/g, ' ') // collapse whitespace
      .replace(/>\s+</g, '><') // remove space between tags
      .trim();
    setOutput(minified);
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="html" />;
}

export function CssMinifier() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const run = () => {
    const minified = input
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*{\s*/g, '{')
      .replace(/\s*}\s*/g, '}')
      .replace(/\s*:\s*/g, ':')
      .replace(/\s*;\s*/g, ';')
      .trim();
    setOutput(minified);
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="css" />;
}

export function JsMinifier() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const run = () => {
    const minified = input
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    setOutput(minified);
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="javascript" />;
}

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const { toast } = useToast();

  const run = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch (e: any) {
      toast({ title: "Invalid JSON", description: e.message, variant: "destructive" });
    }
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="json" />;
}

export function HtmlValidator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const run = () => {
    const errors: string[] = [];
    if (!input.includes("<!DOCTYPE html>")) errors.push("Missing <!DOCTYPE html>");
    if (!input.includes("<html")) errors.push("Missing <html> tag");
    
    // Basic unclosed tag check
    const tags = input.match(/<\/?([a-z0-9]+)[^>]*>/gi) || [];
    let stack = 0;
    tags.forEach(t => {
      if(!t.includes('/') && !t.endsWith('/>') && !['<br>','<img>','<hr>','<input>','<meta>','<link>'].includes(t.split(' ')[0]+'>')) stack++;
      if(t.includes('</')) stack--;
    });
    
    if (stack !== 0) errors.push(`Unbalanced tags detected (balance: ${stack})`);
    
    setOutput(errors.length ? errors.join("\n") : "✅ No basic HTML errors found!");
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="text" btnText="Validate HTML" />;
}

export function CssValidator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const run = () => {
    const errors: string[] = [];
    const openBraces = (input.match(/\{/g) || []).length;
    const closeBraces = (input.match(/\}/g) || []).length;
    
    if (openBraces !== closeBraces) errors.push(`Mismatched braces: ${openBraces} open, ${closeBraces} closed`);
    if (input.includes(';') === false && input.includes(':')) errors.push("Missing semicolons detected");
    
    setOutput(errors.length ? errors.join("\n") : "✅ No basic CSS errors found!");
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="text" btnText="Validate CSS" />;
}

export function JsObfuscator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const run = () => {
    // Very basic obfuscation (btoa wrapper)
    const encoded = btoa(input);
    const code = `eval(atob('${encoded}'));`;
    setOutput(code);
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="javascript" />;
}

export function JsDeobfuscator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const { toast } = useToast();

  const run = () => {
    try {
      const match = input.match(/atob\(['"]([^'"]+)['"]\)/);
      if (match && match[1]) {
        setOutput(atob(match[1]));
      } else {
        setOutput("Could not detect simple base64 obfuscation pattern.");
      }
    } catch (e) {
      toast({ title: "Failed to deobfuscate", variant: "destructive" });
    }
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="javascript" />;
}

export function CodeBeautifier() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const run = () => {
    // Simple basic formatting logic for generic C-like languages
    let formatted = '';
    let indent = 0;
    for (let i = 0; i < input.length; i++) {
      const char = input[i];
      if (char === '{' || char === '[') {
        indent++;
        formatted += char + '\n' + '  '.repeat(indent);
      } else if (char === '}' || char === ']') {
        indent = Math.max(0, indent - 1);
        formatted += '\n' + '  '.repeat(indent) + char;
      } else if (char === ';') {
        formatted += char + '\n' + '  '.repeat(indent);
      } else {
        formatted += char;
      }
    }
    setOutput(formatted.replace(/\n\s*\n/g, '\n'));
  };

  return <ToolIO input={input} setInput={setInput} output={output} run={run} lang="javascript" />;
}

export function CodeToImage() {
  const [input, setInput] = useState("function helloWorld() {\n  console.log('Hello, developers!');\n}");
  const codeRef = useRef<HTMLDivElement>(null);

  const download = async () => {
    if (codeRef.current) {
      const dataUrl = await htmlToImage.toPng(codeRef.current);
      const link = document.createElement('a');
      link.download = 'code-snippet.png';
      link.href = dataUrl;
      link.click();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <label className="text-sm font-medium text-muted-foreground">Source Code</label>
        <Textarea 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          className="h-[400px]"
          placeholder="Paste your code here..."
        />
        <Button onClick={download} className="w-full">
          <Download size={18} /> Export as PNG
        </Button>
      </div>
      <div className="space-y-4">
        <label className="text-sm font-medium text-muted-foreground">Preview</label>
        <div className="bg-secondary p-8 rounded-xl flex items-center justify-center min-h-[400px] overflow-auto">
          <div 
            ref={codeRef}
            className="p-6 bg-[#282c34] rounded-xl shadow-2xl min-w-[300px] max-w-full"
          >
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <SyntaxHighlighter language="javascript" style={atomOneDark} customStyle={{background: 'transparent', padding: 0}}>
              {input || ' '}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable IO layout for many tools
function ToolIO({ input, setInput, output, run, lang = "text", btnText = "Run Tool" }: any) {
  const { toast } = useToast();
  
  const copy = () => {
    navigator.clipboard.writeText(output);
    toast({ title: "Copied to clipboard!" });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <label className="text-sm font-medium text-muted-foreground">Input</label>
        <Textarea value={input} onChange={e => setInput(e.target.value)} className="h-[300px]" />
        <Button onClick={run} className="w-full">
          <Play size={18} /> {btnText}
        </Button>
      </div>
      <div className="space-y-4">
        <label className="text-sm font-medium text-muted-foreground">Output</label>
        <div className="relative">
          <Textarea value={output} readOnly className="h-[300px] bg-secondary border-secondary focus:border-secondary" />
          {output && (
            <Button variant="secondary" size="sm" className="absolute top-2 right-2 px-2 py-1 h-auto text-xs" onClick={copy}>
              <Copy size={14} /> Copy
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
