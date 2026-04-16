import { motion } from "motion/react";
import { BookOpen, Cpu, Rocket, Terminal } from "lucide-react";

const courses = [
  {
    title: "Intro to AutoMateIQ",
    desc: "AutoMateIQ কী এবং কেন এটি ভবিষ্যৎ? আধুনিক প্রযুক্তির সাথে পরিচিতি।",
    icon: BookOpen,
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30"
  },
  {
    title: "AI Agents",
    desc: "কীভাবে মাল্টি-এজেন্ট সিস্টেম কাজ করে এবং আপনার কাজ সহজ করে।",
    icon: Cpu,
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/30"
  },
  {
    title: "Building SaaS",
    desc: "কোডিং না জেনেও নিজের স্টার্টআপ শুরু করার পূর্ণাঙ্গ গাইডলাইন।",
    icon: Rocket,
    color: "from-orange-500/20 to-red-500/20",
    border: "border-orange-500/30"
  },
  {
    title: "Prompt Engineering",
    desc: "প্রো লেভেলের প্রম্পট লেখার কৌশল যা আপনাকে অন্যদের থেকে এগিয়ে রাখবে।",
    icon: Terminal,
    color: "from-green-500/20 to-emerald-500/20",
    border: "border-green-500/30"
  }
];

export default function Curriculum() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">এই কোর্সে আপনি যা শিখবেন</h2>
          <p className="text-white/60">আধুনিক AI টুলস ব্যবহার করে নিজেকে দক্ষ করে তোলার পূর্ণাঙ্গ সিলেবাস</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-2xl bg-gradient-to-br ${item.color} border ${item.border} glass-morphism group transition-all`}
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
