import React, { useMemo } from "react";
import { useParams } from "wouter";
import { ToolLayout } from "@/components/ToolLayout";
import { getToolById } from "@/lib/registry";
import { Navbar, Footer } from "@/components/Shared";
import NotFound from "./not-found";

// Dynamic import mapping for all 50 tools to keep routing clean
import * as CodeTools from "@/tools/CodeTools";
import * as DataTools from "@/tools/DataTools";
import * as CssTools from "@/tools/CssTools";
import * as SeoTools from "@/tools/SeoTools";
import * as UtilityTools from "@/tools/UtilityTools";

const componentMap: Record<string, React.FC> = {
  "html-minifier": CodeTools.HtmlMinifier,
  "css-minifier": CodeTools.CssMinifier,
  "js-minifier": CodeTools.JsMinifier,
  "json-formatter": CodeTools.JsonFormatter,
  "html-validator": CodeTools.HtmlValidator,
  "css-validator": CodeTools.CssValidator,
  "js-obfuscator": CodeTools.JsObfuscator,
  "js-deobfuscator": CodeTools.JsDeobfuscator,
  "code-beautifier": CodeTools.CodeBeautifier,
  "code-to-image": CodeTools.CodeToImage,
  
  "base64-encoder": DataTools.Base64Encoder,
  "base64-decoder": DataTools.Base64Decoder,
  "url-encoder": DataTools.UrlEncoder,
  "url-decoder": DataTools.UrlDecoder,
  "number-base-converter": DataTools.NumberBaseConverter,
  "unix-timestamp": DataTools.UnixTimestamp,
  "csv-to-json": DataTools.CsvToJson,
  "json-to-csv": DataTools.JsonToCsv,
  "xml-to-json": DataTools.XmlToJson,
  "fake-api-generator": DataTools.FakeApiGenerator,

  "css-gradient": CssTools.CssGradient,
  "box-shadow": CssTools.BoxShadow,
  "border-radius": CssTools.BorderRadius,
  "color-palette": CssTools.ColorPalette,
  "css-button": CssTools.CssButton,
  "css-animation": CssTools.CssAnimation,
  "glassmorphism": CssTools.Glassmorphism,
  "neumorphism": CssTools.Neumorphism,
  "favicon-generator": CssTools.FaviconGenerator,
  "responsive-preview": CssTools.ResponsivePreview,

  "meta-tag-generator": SeoTools.MetaTagGenerator,
  "og-generator": SeoTools.OpenGraphGenerator,
  "robots-txt": SeoTools.RobotsTxt,
  "sitemap-generator": SeoTools.SitemapGenerator,
  "keyword-density": SeoTools.KeywordDensity,
  "website-speed": SeoTools.WebsiteSpeed,
  "broken-link-checker": SeoTools.BrokenLinkChecker,

  "slug-generator": UtilityTools.SlugGenerator,
  "word-counter": UtilityTools.WordCounter,
  "password-generator": UtilityTools.PasswordGenerator,
  "password-strength": UtilityTools.PasswordStrength,
  "uuid-generator": UtilityTools.UuidGenerator,
  "random-number": UtilityTools.RandomNumber,
  "hash-generator": UtilityTools.HashGenerator,
  "lorem-ipsum": UtilityTools.LoremIpsum,
  "text-case": UtilityTools.TextCaseConverter,
  "text-diff": UtilityTools.TextDiff,
  "markdown-to-html": UtilityTools.MarkdownToHtml,
  "random-token": UtilityTools.RandomToken,
  "qr-code": UtilityTools.QrCode,
};

export default function ToolPage() {
  const { id } = useParams<{ id: string }>();
  
  const tool = useMemo(() => getToolById(id || ""), [id]);
  const Component = useMemo(() => componentMap[id || ""], [id]);

  if (!tool || !Component) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <ToolLayout title={tool.name} description={tool.description}>
          <Component />
        </ToolLayout>
      </main>
      <Footer />
    </div>
  );
}
