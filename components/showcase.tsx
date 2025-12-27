"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Code, Layout, Smartphone, Globe, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const codeSnippets = {
  react: `import { Button } from "@/components/ui/button"

export function App() {
  return (
    <div className="flex gap-4">
      <Button variant="default">Primary Action</Button>
      <Button variant="outline">Secondary Action</Button>
    </div>
  )
}`,
  nextjs: `// app/page.tsx
export default function Home() {
  return (
    <main className="container py-24">
      <h1 className="text-4xl font-bold">
        Next.js Portfolio
      </h1>
      <p className="mt-4 text-muted-foreground">
        Built with App Router and Server Components.
      </p>
    </main>
  )
}`,
  tailwind: `.hero-gradient {
  background: linear-gradient(
    to right,
    var(--primary),
    var(--secondary)
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}`,
};

export function Showcase() {
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="demo" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/30 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">
            Projects
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Selected <span className="text-primary">Work</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A small peek into the code and patterns used in this site.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: interactive tabs */}
          <div className="lg:col-span-7">
            <Card className="border-border bg-card/80 backdrop-blur-sm overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="text-xs font-mono text-muted-foreground opacity-60">
                  code-snippets.tsx
                </div>
                <div className="w-12 h-1" /> {/* Spacer */}
              </div>

              <Tabs defaultValue="react" className="w-full">
                <div className="px-6 py-4 border-b border-border bg-muted/10">
                  <TabsList className="bg-muted/50">
                    <TabsTrigger value="react" className="gap-2">
                      <Code className="h-4 w-4" />
                      React
                    </TabsTrigger>
                    <TabsTrigger value="nextjs" className="gap-2">
                      <Globe className="h-4 w-4" />
                      Next.js
                    </TabsTrigger>
                    <TabsTrigger value="tailwind" className="gap-2">
                      <Layout className="h-4 w-4" />
                      CSS
                    </TabsTrigger>
                  </TabsList>
                </div>

                {Object.entries(codeSnippets).map(([key, code]) => (
                  <TabsContent
                    key={key}
                    value={key}
                    className="p-0 m-0 relative"
                  >
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-4 right-4 h-8 w-8 text-muted-foreground hover:text-primary transition-colors z-20"
                      onClick={() => copyToClipboard(code)}
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                    <pre className="p-6 overflow-x-auto text-sm font-mono leading-relaxed bg-black/5 dark:bg-black/20 max-h-[400px]">
                      <code className="text-foreground dark:text-foreground/90">
                        {code}
                      </code>
                    </pre>
                  </TabsContent>
                ))}
              </Tabs>
            </Card>
          </div>

          {/* Right Side: details and callouts */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <Smartphone className="h-6 w-6 text-primary" />
                Responsive Layout
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Built to work well on phones first, then scale up for larger
                screens.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <Code className="h-6 w-6 text-primary" />
                TypeScript + Components
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Reusable components, clear props, and patterns that are easy to
                extend.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-xl bg-primary/5 border border-primary/20"
            >
              <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                Technical Specs
              </div>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-primary" />
                  Next.js 16
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-primary" />
                  React 19
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-primary" />
                  Tailwind CSS 4
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-primary" />
                  Framer Motion
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
