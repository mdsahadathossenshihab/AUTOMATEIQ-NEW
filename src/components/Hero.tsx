import { motion } from "motion/react";
import { Play, Sparkles } from "lucide-react";

interface HeroProps {
  onEnroll: () => void;
}

export default function Hero({ onEnroll }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-blue/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/20 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neon-cyan text-xs font-medium mb-6"
        >
          <Sparkles className="w-3 h-3" />
          AI-Powered Learning Revolution
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
        >
          Vibe Coding দিয়ে AI-এর জাদুতে <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple neon-glow-blue">
            অ্যাপ বানান কোডিং ছাড়াই!
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10"
        >
          মাত্র ৯৯ টাকায় শিখুন কীভাবে আধুনিক AI টুলস ব্যবহার করে কয়েক মিনিটে প্রফেশনাল লেভেলের সফটওয়্যার ও ওয়েবসাইট তৈরি করা যায়।
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnroll}
            className="w-full sm:w-auto px-8 py-4 bg-neon-purple text-white font-bold rounded-xl text-lg shadow-[0_0_25px_rgba(188,19,254,0.4)] hover:shadow-[0_0_40px_rgba(188,19,254,0.6)] transition-all"
          >
            মাত্র ৯৯ টাকায় আজই শুরু করুন
          </motion.button>
          
          <button 
            onClick={onEnroll}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-all">
              <Play className="w-4 h-4 fill-current" />
            </div>
            কোর্স ট্রেলার দেখুন
          </button>
        </motion.div>

        {/* Mock AI Code Editor Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-deep-charcoal/50 backdrop-blur-xl"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="mx-auto text-xs text-white/30 font-mono">vibe-coding-agent.ts</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 min-h-[400px]">
            <div className="col-span-2 p-6 border-r border-white/5 font-mono text-sm text-left overflow-hidden">
              <div className="space-y-2">
                <div className="flex gap-4"><span className="text-white/20">1</span><span className="text-neon-purple">import</span> <span className="text-white/70">{"{ AI_Agent }"}</span> <span className="text-neon-purple">from</span> <span className="text-neon-cyan">"@vibe/core"</span>;</div>
                <div className="flex gap-4"><span className="text-white/20">2</span></div>
                <div className="flex gap-4"><span className="text-white/20">3</span><span className="text-neon-purple">const</span> <span className="text-white/70">app</span> = <span className="text-neon-purple">new</span> <span className="text-neon-blue">AI_Agent</span>();</div>
                <div className="flex gap-4"><span className="text-white/20">4</span></div>
                <div className="flex gap-4"><span className="text-white/20">5</span><span className="text-white/70">app.</span><span className="text-neon-blue">build</span>({"{"}</div>
                <div className="flex gap-4"><span className="text-white/20">6</span>  <span className="text-white/70">prompt:</span> <span className="text-neon-cyan">"Create a viral SaaS app"</span>,</div>
                <div className="flex gap-4"><span className="text-white/20">7</span>  <span className="text-white/70">features: [</span><span className="text-neon-cyan">"Auth"</span>, <span className="text-neon-cyan">"Payments"</span>, <span className="text-neon-cyan">"AI"</span><span className="text-white/70">]</span></div>
                <div className="flex gap-4"><span className="text-white/20">8</span>{"}"});</div>
                <div className="flex gap-4"><span className="text-white/20">9</span></div>
                <div className="flex gap-4 animate-pulse"><span className="text-white/20">10</span><span className="text-neon-blue">|</span></div>
              </div>
            </div>
            
            <div className="p-6 bg-white/[0.02] flex flex-col gap-4">
              <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">AI Assistant</div>
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                className="p-3 rounded-xl bg-neon-blue/10 border border-neon-blue/20 text-xs text-neon-blue leading-relaxed"
              >
                "I'm building your SaaS app now. Adding Stripe integration..."
              </motion.div>
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 2 }}
                className="p-3 rounded-xl bg-neon-purple/10 border border-neon-purple/20 text-xs text-neon-purple leading-relaxed"
              >
                "UI components generated. Ready for deployment! 🚀"
              </motion.div>
              
              <div className="mt-auto pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-[10px] text-white/30">
                  <span>Status: Building</span>
                  <span className="text-neon-cyan">98%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "98%" }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-full bg-neon-cyan"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
