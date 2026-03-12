import { 
  Code2, FileJson, FileCode2, Image as ImageIcon, Braces, 
  Binary, Link, Hash as HashIcon, Clock, Table, Database,
  Palette, Box, Layout, Type, MousePointerClick, Smartphone,
  Search, Globe, FileText, Activity, Link2, 
  TextCursor, Edit3, KeyRound, ShieldCheck, Fingerprint, Shuffle, 
  AlignLeft, Type as TypeIcon, SplitSquareHorizontal, FileDown, ScanBarcode
} from "lucide-react";

export type Category = "Code Tools" | "Data & Converter Tools" | "CSS & Design Tools" | "SEO Tools" | "Utility Tools";

export interface ToolMeta {
  id: string;
  name: string;
  description: string;
  category: Category;
  icon: any;
}

export const toolsRegistry: ToolMeta[] = [
  // CATEGORY 1: Code Tools
  { id: "html-minifier", name: "HTML Minifier", description: "Minify HTML code by removing whitespace and comments.", category: "Code Tools", icon: Code2 },
  { id: "css-minifier", name: "CSS Minifier", description: "Compress CSS code to reduce file size.", category: "Code Tools", icon: FileCode2 },
  { id: "js-minifier", name: "JavaScript Minifier", description: "Minify JS code for production use.", category: "Code Tools", icon: Braces },
  { id: "json-formatter", name: "JSON Formatter", description: "Format and pretty-print JSON data.", category: "Code Tools", icon: FileJson },
  { id: "html-validator", name: "HTML Validator", description: "Check HTML for common syntax errors.", category: "Code Tools", icon: Code2 },
  { id: "css-validator", name: "CSS Validator", description: "Check CSS for missing braces and semicolons.", category: "Code Tools", icon: FileCode2 },
  { id: "js-obfuscator", name: "JavaScript Obfuscator", description: "Protect your JS code by obfuscating it.", category: "Code Tools", icon: ShieldCheck },
  { id: "js-deobfuscator", name: "JavaScript Deobfuscator", description: "Attempt to deobfuscate simple JS code.", category: "Code Tools", icon: Braces },
  { id: "code-beautifier", name: "Code Beautifier", description: "Format messy code automatically.", category: "Code Tools", icon: AlignLeft },
  { id: "code-to-image", name: "Code to Image Generator", description: "Create beautiful images of your source code.", category: "Code Tools", icon: ImageIcon },

  // CATEGORY 2: Data & Converter Tools
  { id: "base64-encoder", name: "Base64 Encoder", description: "Encode text or data to Base64 format.", category: "Data & Converter Tools", icon: Binary },
  { id: "base64-decoder", name: "Base64 Decoder", description: "Decode Base64 strings back to text.", category: "Data & Converter Tools", icon: Binary },
  { id: "url-encoder", name: "URL Encoder", description: "Encode strings for safe URL transmission.", category: "Data & Converter Tools", icon: Link },
  { id: "url-decoder", name: "URL Decoder", description: "Decode URL-encoded strings.", category: "Data & Converter Tools", icon: Link },
  { id: "number-base-converter", name: "Number Base Converter", description: "Convert between Hex, Dec, Oct, and Bin.", category: "Data & Converter Tools", icon: HashIcon },
  { id: "unix-timestamp", name: "Unix Timestamp Converter", description: "Convert epoch timestamps to human dates.", category: "Data & Converter Tools", icon: Clock },
  { id: "csv-to-json", name: "CSV to JSON Converter", description: "Convert CSV table data into JSON format.", category: "Data & Converter Tools", icon: Table },
  { id: "json-to-csv", name: "JSON to CSV Converter", description: "Convert JSON array data into CSV.", category: "Data & Converter Tools", icon: FileJson },
  { id: "xml-to-json", name: "XML to JSON Converter", description: "Parse XML documents into JSON objects.", category: "Data & Converter Tools", icon: Database },
  { id: "fake-api-generator", name: "Fake API Data Generator", description: "Generate mock JSON data for API testing.", category: "Data & Converter Tools", icon: Database },

  // CATEGORY 3: CSS & Design Tools
  { id: "css-gradient", name: "CSS Gradient Generator", description: "Create beautiful CSS gradients visually.", category: "CSS & Design Tools", icon: Palette },
  { id: "box-shadow", name: "Box Shadow Generator", description: "Design CSS box shadows with live preview.", category: "CSS & Design Tools", icon: Box },
  { id: "border-radius", name: "Border Radius Generator", description: "Create complex border shapes visually.", category: "CSS & Design Tools", icon: Layout },
  { id: "color-palette", name: "Color Palette Generator", description: "Generate matching color palettes from hex.", category: "CSS & Design Tools", icon: Palette },
  { id: "css-button", name: "CSS Button Generator", description: "Design custom CSS buttons quickly.", category: "CSS & Design Tools", icon: MousePointerClick },
  { id: "css-animation", name: "CSS Animation Generator", description: "Create CSS keyframe animations.", category: "CSS & Design Tools", icon: Activity },
  { id: "glassmorphism", name: "Glassmorphism Generator", description: "Generate frosted glass CSS effects.", category: "CSS & Design Tools", icon: Box },
  { id: "neumorphism", name: "Neumorphism Generator", description: "Create soft UI neumorphic designs.", category: "CSS & Design Tools", icon: Box },
  { id: "favicon-generator", name: "Favicon Generator", description: "Convert text or emojis to favicons.", category: "CSS & Design Tools", icon: ImageIcon },
  { id: "responsive-preview", name: "Responsive Screen Preview", description: "Preview websites in different device sizes.", category: "CSS & Design Tools", icon: Smartphone },

  // CATEGORY 4: SEO Tools
  { id: "meta-tag-generator", name: "Meta Tag Generator", description: "Generate SEO meta tags for HTML.", category: "SEO Tools", icon: Search },
  { id: "og-generator", name: "Open Graph Generator", description: "Create social media preview tags.", category: "SEO Tools", icon: Globe },
  { id: "robots-txt", name: "Robots.txt Generator", description: "Create instructions for web crawlers.", category: "SEO Tools", icon: FileText },
  { id: "sitemap-generator", name: "Sitemap.xml Generator", description: "Generate basic XML sitemaps.", category: "SEO Tools", icon: FileText },
  { id: "keyword-density", name: "Keyword Density Checker", description: "Analyze text for keyword usage.", category: "SEO Tools", icon: Type },
  { id: "website-speed", name: "Website Speed Checker", description: "Analyze web page loading performance metrics.", category: "SEO Tools", icon: Activity },
  { id: "broken-link-checker", name: "Broken Link Checker", description: "Find dead links on websites.", category: "SEO Tools", icon: Link2 },

  // CATEGORY 5: Utility Tools
  { id: "slug-generator", name: "Slug Generator", description: "Convert strings into URL-friendly slugs.", category: "Utility Tools", icon: TextCursor },
  { id: "word-counter", name: "Word Counter", description: "Count words, chars, and reading time.", category: "Utility Tools", icon: Edit3 },
  { id: "password-generator", name: "Password Generator", description: "Create secure random passwords.", category: "Utility Tools", icon: KeyRound },
  { id: "password-strength", name: "Password Strength Checker", description: "Test the security of your passwords.", category: "Utility Tools", icon: ShieldCheck },
  { id: "uuid-generator", name: "UUID Generator", description: "Generate random UUID v4 identifiers.", category: "Utility Tools", icon: Fingerprint },
  { id: "random-number", name: "Random Number Generator", description: "Generate random numbers in a range.", category: "Utility Tools", icon: Shuffle },
  { id: "hash-generator", name: "Hash Generator", description: "Create MD5, SHA-256 hashes from text.", category: "Utility Tools", icon: HashIcon },
  { id: "lorem-ipsum", name: "Lorem Ipsum Generator", description: "Generate placeholder text.", category: "Utility Tools", icon: AlignLeft },
  { id: "text-case", name: "Text Case Converter", description: "Convert text to Camel, Snake, Title case.", category: "Utility Tools", icon: TypeIcon },
  { id: "text-diff", name: "Text Diff Checker", description: "Compare two texts and find differences.", category: "Utility Tools", icon: SplitSquareHorizontal },
  { id: "markdown-to-html", name: "Markdown to HTML Converter", description: "Convert MD to raw HTML.", category: "Utility Tools", icon: FileDown },
  { id: "random-token", name: "Random Token Generator", description: "Generate secure hex or base64 tokens.", category: "Utility Tools", icon: Fingerprint },
  { id: "qr-code", name: "QR Code Generator", description: "Create QR codes from text or URLs.", category: "Utility Tools", icon: ScanBarcode },
];

export const getToolById = (id: string) => toolsRegistry.find(t => t.id === id);
export const getToolsByCategory = (cat: Category) => toolsRegistry.filter(t => t.category === cat);
export const categories: Category[] = [
  "Code Tools", "Data & Converter Tools", "CSS & Design Tools", "SEO Tools", "Utility Tools"
];
