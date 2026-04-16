import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Clock, CheckCircle2 } from "lucide-react";

interface PricingProps {
  onEnroll: () => void;
}

export default function Pricing({ onEnroll }: PricingProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 5, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="pricing-section" className="py-24 bg-neon-blue/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue to-transparent" />
      
      <div className="max-w-4xl mx-auto px-4">
        <div className="glass-morphism border-2 border-neon-blue/30 rounded-3xl p-8 md:p-12 text-center relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-neon-blue text-deep-charcoal font-bold rounded-full shadow-[0_0_20px_rgba(0,242,255,0.5)]">
            সীমিত সময়ের অফার!
          </div>

          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">বিশেষ অফার</h2>
            <div className="flex items-center justify-center gap-6 mb-4">
              <span className="text-2xl text-white/40 line-through">৯৯৯ টাকা</span>
              <span className="text-6xl md:text-7xl font-bold text-neon-blue neon-glow-blue">৯৯ টাকা</span>
            </div>
            <p className="text-white/60">এককালীন পেমেন্ট, লাইফটাইম অ্যাক্সেস</p>
          </div>

          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-neon-purple">
              <Clock className="w-5 h-5" />
              <span className="font-mono text-xl font-bold">
                {String(timeLeft.hours).padStart(2, '0')}:
                {String(timeLeft.minutes).padStart(2, '0')}:
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
            <span className="text-sm text-white/50">বাকি আছে</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-md mx-auto mb-10">
            {["ফুল কোর্স অ্যাক্সেস", "সাপোর্ট কমিউনিটি", "প্রজেক্ট সোর্স কোড", "সার্টিফিকেট"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-white/80">
                <CheckCircle2 className="w-5 h-5 text-neon-cyan" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnroll}
            className="w-full py-5 bg-neon-blue text-deep-charcoal font-black text-2xl rounded-2xl shadow-[0_0_30px_rgba(0,242,255,0.4)] hover:shadow-[0_0_50px_rgba(0,242,255,0.6)] transition-all"
          >
            এনরোল করুন - ৯৯৳
          </motion.button>
        </div>
      </div>
    </section>
  );
}
