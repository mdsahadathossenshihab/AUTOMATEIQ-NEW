import { CheckCircle } from "lucide-react";

const audiences = [
  "যারা প্রোগ্রামিং শিখতে ভয় পান কিন্তু টেক-এ ক্যারিয়ার গড়তে চান।",
  "যারা ফ্রিল্যান্সিং করতে চান দ্রুত প্রজেক্ট ডেলিভারি দিয়ে।",
  "যারা নিজের আইডিয়াকে বাস্তবে রূপ দিতে চান।",
  "যারা AI টুলস ব্যবহার করে প্রোডাক্টিভিটি ১০ গুণ বাড়াতে চান।"
];

export default function TargetAudience() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              কাদের জন্য এই কোর্স?
            </h2>
            <div className="space-y-6">
              {audiences.map((text, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="mt-1 w-6 h-6 rounded-full bg-neon-purple/20 border border-neon-purple/50 flex items-center justify-center flex-shrink-0 group-hover:bg-neon-purple transition-colors">
                    <CheckCircle className="w-4 h-4 text-neon-purple group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-lg text-white/80 group-hover:text-white transition-colors">{text}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 relative">
            <div className="absolute -inset-4 bg-neon-blue/20 blur-3xl rounded-full animate-pulse" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl glass-morphism p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-neon-blue/20 flex items-center justify-center text-neon-blue">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">AI Website Builder</h4>
                    <p className="text-xs text-white/40">Build landing pages in seconds</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-neon-purple/20 flex items-center justify-center text-neon-purple">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">SaaS Generator</h4>
                    <p className="text-xs text-white/40">Full-stack apps without code</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-neon-cyan/20 flex items-center justify-center text-neon-cyan">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">AI Agents</h4>
                    <p className="text-xs text-white/40">Automate your business tasks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
