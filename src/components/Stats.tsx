import { Users, Video, MessageCircle } from "lucide-react";

const stats = [
  { icon: Users, label: "৫০০০+ লার্নার্স", color: "text-neon-blue" },
  { icon: Video, label: "লাইফটাইম অ্যাক্সেস", color: "text-neon-purple" },
  { icon: MessageCircle, label: "২৪/৭ সাপোর্ট কমিউনিটি", color: "text-neon-cyan" },
];

export default function Stats() {
  return (
    <div className="py-12 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center justify-center gap-4 group">
              <div className={`p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-xl font-semibold tracking-tight">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
