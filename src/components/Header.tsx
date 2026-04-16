import { motion } from "motion/react";
import { Zap } from "lucide-react";

interface HeaderProps {
  onEnroll: () => void;
}

export default function Header({ onEnroll }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-neon-blue rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.5)]">
            <Zap className="w-5 h-5 text-deep-charcoal fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">
            AutoMate<span className="text-neon-blue">IQ</span>
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-medium text-white/70 hover:text-white transition-colors">
            Login
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnroll}
            className="px-5 py-2 bg-neon-blue text-deep-charcoal font-bold rounded-full text-sm shadow-[0_0_20px_rgba(0,242,255,0.3)] hover:shadow-[0_0_30px_rgba(0,242,255,0.5)] transition-all"
          >
            Enroll Now
          </motion.button>
        </div>
      </div>
    </header>
  );
}
