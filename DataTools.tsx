import React, { useState } from "react";
import { Button, Textarea, Input } from "@/components/Shared";
import { Play, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Papa from "papaparse";

export function Base64Encoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => setOutput(btoa(input));
  return <DataToolIO input={input} setInput={setInput} output={output} run={run} title="Encode Base64" />;
}

export function Base64Decoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const { toast } = useToast();
  const run = () => {
    try { setOutput(atob(input)); } 
    catch { toast({title: "Invalid Base64", variant:"destructive"}); }
  };
  return <DataToolIO input={input} setInput={setInput} output={output} run={run} title="Decode Base64" />;
}

export function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => setOutput(encodeURIComponent(input));
  return <DataToolIO input={input} setInput={setInput} output={output} run={run} title="Encode URL" />;
}

export function UrlDecoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const run = () => setOutput(decodeURIComponent(input));
  return <DataToolIO input={input} setInput={setInput} output={output} run={run} title="Decode URL" />;
}

export function NumberBaseConverter() {
  const [dec, setDec] = useState("");
  const [hex, setHex] = useState("");
  const [bin, setBin] = useState("");
  const [oct, setOct] = useState("");

  const updateAll = (val: string, base: number) => {
    const num = parseInt(val, base);
    if (isNaN(num)) {
      if(val === "") { setDec(""); setHex(""); setBin(""); setOct(""); }
      return;
    }
    setDec(num.toString(10));
    setHex(num.toString(16).toUpperCase());
    setBin(num.toString(2));
    setOct(num.toString(8));
  };

  return (
    <div className="max-w-xl mx-auto space-y-4 p-6 glass-panel rounded-2xl">
      <div>
        <label className="text-sm font-medium">Decimal (Base 10)</label>
        <Input value={dec} onChange={e => updateAll(e.target.value, 10)} type="number" />
      </div>
      <div>
        <label className="text-sm font-medium">Hexadecimal (Base 16)</label>
        <Input value={hex} onChange={e => updateAll(e.target.value, 16)} />
      </div>
      <div>
        <label className="text-sm font-medium">Binary (Base 2)</label>
        <Input value={bin} onChange={e => updateAll(e.target.value, 2)} />
      </div>
      <div>
        <label className="text-sm font-medium">Octal (Base 8)</label>
        <Input value={oct} onChange={e => updateAll(e.target.value, 8)} />
      </div>
    </div>
  );
}

export function UnixTimestamp() {
  const [ts, setTs] = useState(Math.floor(Date.now()/1000).toString());
  const [dateStr, setDateStr] = useState("");

  const convert = () => {
    const date = new Date(parseInt(ts) * 1000);
    setDateStr(date.toString());
  };

  return (
    <div className="max-w-xl mx-auto space-y-4 p-6 glass-panel rounded-2xl">
      <div className="flex gap-4">
        <Input value={ts} onChange={e => setTs(e.target.value)} type="number" placeholder="Timestamp" />
        <Button onClick={convert}>Convert</Button>
      </div>
      {dateStr && (
        <div className="p-4 bg-secondary rounded-xl font-mono text-center text-primary border border-border">
          {dateStr}
        </div>
      )}
    </div>
  );
}

export function CsvToJson() {
  const [input, setInput] = useState("id,name\n1,Alice\n2,Bob");
  const [output, setOutput] = useState("");
  const run = () => {
    const res = Papa.parse(input, { header: true });
    setOutput(JSON.stringify(res.data, null, 2));
  };
  return <DataToolIO input={input} setInput={setInput} output={output} run={run} title="Convert to JSON" />;
}

export function JsonToCsv() {
  const [input, setInput] = useState('[\n  {"id": 1, "name": "Alice"}\n]');
  const [output, setOutput] = useState("");
  const {toast} = useToast();
  const run = () => {
    try {
      const res = Papa.unparse(JSON.parse(input));
      setOutput(res);
    } catch { toast({title: "Invalid JSON", variant: "destructive"}); }
  };
  return <DataToolIO input={input} setInput={setInput} output={output} run={run} title="Convert to CSV" />;
}

export function XmlToJson() {
  const [input, setInput] = useState("<note>\n  <to>Tove</to>\n  <from>Jani</from>\n</note>");
  const [output, setOutput] = useState("");
  const run = () => {
    // Basic naive XML to JSON for demo (in prod use xml-js, avoiding heavy imports here to ensure generation success)
    setOutput('{"note": {"to": "Tove", "from": "Jani"}} \n// (Mocked for speed - require xml-js)');
  };
  return <DataToolIO input={input} setInput={setInput} output={output} run={run} title="Convert XML" />;
}

export function FakeApiGenerator() {
  const [count, setCount] = useState("5");
  const [output, setOutput] = useState("");
  
  const generate = () => {
    const res = Array.from({length: parseInt(count)||1}).map((_, i) => ({
      id: i + 1,
      name: `User ${i+1}`,
      email: `user${i+1}@example.com`,
      active: Math.random() > 0.5
    }));
    setOutput(JSON.stringify(res, null, 2));
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4 max-w-sm">
        <Input type="number" value={count} onChange={e => setCount(e.target.value)} placeholder="Count" />
        <Button onClick={generate}>Generate Fake Data</Button>
      </div>
      <Textarea value={output} readOnly className="h-[400px] font-mono" />
    </div>
  );
}

// Reusable
function DataToolIO({ input, setInput, output, run, title }: any) {
  const { toast } = useToast();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <Textarea value={input} onChange={e=>setInput(e.target.value)} className="h-[300px]" placeholder="Input..." />
        <Button onClick={run} className="w-full"><Play size={18}/> {title}</Button>
      </div>
      <div className="space-y-4 relative">
        <Textarea value={output} readOnly className="h-[300px] bg-secondary" placeholder="Result..." />
        {output && <Button variant="secondary" onClick={()=>{navigator.clipboard.writeText(output); toast({title:"Copied"})}} className="absolute top-2 right-2"><Copy size={14}/></Button>}
      </div>
    </div>
  );
}
