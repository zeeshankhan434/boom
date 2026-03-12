import React, { useState } from "react";
import { Button, Input, Textarea } from "@/components/Shared";
import { useToast } from "@/hooks/use-toast";
import { QRCodeSVG } from 'qrcode.react';

export function SlugGenerator() {
  const [input, setInput] = useState("");
  const slug = input.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <Input value={input} onChange={e=>setInput(e.target.value)} placeholder="String to convert..." />
      <Input value={slug} readOnly className="bg-secondary text-primary font-mono" />
    </div>
  );
}

export function WordCounter() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  return (
    <div className="space-y-4">
      <Textarea value={text} onChange={e=>setText(e.target.value)} className="h-64" placeholder="Start typing..." />
      <div className="flex gap-4">
        <div className="p-4 glass-panel flex-1 rounded-xl text-center"><div className="text-3xl font-display text-primary">{words}</div><div className="text-sm text-muted-foreground">Words</div></div>
        <div className="p-4 glass-panel flex-1 rounded-xl text-center"><div className="text-3xl font-display text-primary">{chars}</div><div className="text-sm text-muted-foreground">Characters</div></div>
      </div>
    </div>
  );
}

export function PasswordGenerator() {
  const [len, setLen] = useState("16");
  const [pass, setPass] = useState("");
  
  const generate = () => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let res = "";
    for(let i=0; i<parseInt(len); i++) res += charset[Math.floor(Math.random() * charset.length)];
    setPass(res);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex gap-4">
        <Input type="number" value={len} onChange={e=>setLen(e.target.value)} placeholder="Length" className="w-24" />
        <Button onClick={generate} className="flex-1">Generate Secure Password</Button>
      </div>
      {pass && <Input value={pass} readOnly className="text-2xl text-center font-mono py-6 bg-secondary text-primary" />}
    </div>
  );
}

export function UuidGenerator() {
  const [uuid, setUuid] = useState("");
  const generate = () => setUuid(crypto.randomUUID());
  return (
    <div className="max-w-xl mx-auto space-y-6 text-center">
      <Button onClick={generate} size="lg" className="w-full text-lg">Generate UUID v4</Button>
      {uuid && <Input value={uuid} readOnly className="text-center font-mono text-xl py-6 bg-secondary text-primary" />}
    </div>
  );
}

export function TextCaseConverter() {
  const [text, setText] = useState("");
  return (
    <div className="space-y-4">
      <Textarea value={text} onChange={e=>setText(e.target.value)} className="h-48" />
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={()=>setText(text.toUpperCase())}>UPPERCASE</Button>
        <Button variant="outline" onClick={()=>setText(text.toLowerCase())}>lowercase</Button>
      </div>
    </div>
  );
}

export function QrCode() {
  const [text, setText] = useState("https://replit.com");
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Textarea value={text} onChange={e=>setText(e.target.value)} className="h-full min-h-[200px]" placeholder="URL or Text" />
      <div className="flex items-center justify-center p-8 bg-white rounded-2xl">
        <QRCodeSVG value={text || ' '} size={256} />
      </div>
    </div>
  );
}

// Stubs for others
export function PasswordStrength() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Password Strength logic</div> }
export function RandomNumber() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Random Number logic</div> }
export function HashGenerator() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Hash Generator logic (MD5/SHA)</div> }
export function LoremIpsum() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Lorem Ipsum logic</div> }
export function TextDiff() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Text Diff logic</div> }
export function MarkdownToHtml() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Markdown Converter logic</div> }
export function RandomToken() { return <div className="p-8 text-center text-muted-foreground glass-panel border-dashed">Token Generator logic</div> }
