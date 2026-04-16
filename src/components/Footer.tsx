import { Zap, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-16 border-t border-white/5 bg-deep-charcoal">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-neon-blue rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-deep-charcoal fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tighter">
                AutoMate<span className="text-neon-blue">IQ</span>
              </span>
            </div>
            <p className="text-white/50 max-w-sm mb-6">
              আমরা বিশ্বাস করি কোডিং না জেনেও যে কেউ AI এর সাহায্যে আধুনিক সফটওয়্যার ও ওয়েবসাইট তৈরি করতে পারে। আমাদের লক্ষ্য বাংলাদেশের তরুণদের AI-তে দক্ষ করে তোলা।
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-blue hover:text-deep-charcoal transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">লিঙ্কস</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#" className="hover:text-neon-blue transition-colors">হোম</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">কোর্স কারিকুলাম</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">পেমেন্ট মেথড</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">প্রাইভেসি পলিসি</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">যোগাযোগ</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li>Support.automateiq@gmail.com</li>
              <li>+880161818660</li>
              <li>ঢাকা, বাংলাদেশ</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-white/30 text-xs">
          <p>© ২০২৪ AutoMateIQ। সর্বস্বত্ব সংরক্ষিত।</p>
        </div>
      </div>
    </footer>
  );
}
