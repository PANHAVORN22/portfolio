"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Sparkles, Gauge } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "High Performance",
    description:
      "I care about fast load times and smooth interactions — especially on mobile.",
    icon: Zap,
    color: "bg-blue-500/10 text-blue-500",
    delay: 0.1,
  },
  {
    title: "Security-Minded",
    description:
      "Careful defaults and best practices to help keep apps and users safer.",
    icon: Shield,
    color: "bg-purple-500/10 text-purple-500",
    delay: 0.2,
  },
  {
    title: "Product Thinking",
    description:
      "Focus on practical features, clean UX, and maintainable implementations.",
    icon: Sparkles,
    color: "bg-pink-500/10 text-pink-500",
    delay: 0.3,
  },
  {
    title: "Real-time Analytics",
    description:
      "When it matters, I add simple tracking/metrics to understand what users do.",
    icon: Gauge,
    color: "bg-cyan-500/10 text-cyan-500",
    delay: 0.4,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">
            Skills
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-balance">
            What I Build for <span className="text-primary italic">People</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A quick snapshot of how I like to build.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: feature.delay }}
            >
              <Card className="h-full group hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 cursor-default">
                <CardHeader>
                  <div
                    className={`h-12 w-12 rounded-lg ${feature.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
