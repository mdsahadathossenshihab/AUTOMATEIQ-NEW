import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface StickyEnrollProps {
  onEnroll: () => void;
}

export default function StickyEnroll({ onEnroll }: StickyEnrollProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 sm:hidden"
        >
          <button 
            onClick={onEnroll}
            className="w-full py-4 bg-neon-blue text-deep-charcoal font-black text-lg rounded-2xl shadow-[0_-10px_30px_rgba(0,242,255,0.3)]"
          >
            এনরোল করুন - ৯৯৳
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
