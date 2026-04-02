import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowRight, Globe, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center pt-20 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-slate-950 mb-6">
            Travel the world. <br />
            <span className="text-amber-500">Together.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl">
            Numel Travel connects you with the right people, experiences, and opportunities anywhere in the world.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg">Start Exploring</Button>
            <Button variant="outline" size="lg">Learn More</Button>
          </div>
        </motion.div>
      </section>

      {/* Feature Highlights */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Users, title: "Find Companions", description: "Connect with like-minded travelers instantly." },
            { icon: Globe, title: "Global Map", description: "Explore experiences and people worldwide." },
            { icon: Zap, title: "Smart Matching", description: "AI-powered recommendations for your next trip." },
          ].map((feature, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100"
              whileHover={{ y: -5 }}
            >
              <feature.icon className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
