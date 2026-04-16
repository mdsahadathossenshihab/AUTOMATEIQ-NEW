import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "আরিফ হোসেন",
    role: "ফ্রিল্যান্সার",
    text: "কোডিং না জেনেও যে এত সুন্দর ওয়েবসাইট বানানো যায়, এই কোর্স না করলে বিশ্বাসই করতাম না। ৯৯ টাকায় সেরা ইনভেস্টমেন্ট!",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "সাদিয়া ইসলাম",
    role: "স্টুডেন্ট",
    text: "AutoMateIQ-এর AI টুলসগুলো ব্যবহার করে আমি এখন কয়েক ঘণ্টার কাজ কয়েক মিনিটে শেষ করতে পারছি। এটি আমার শেখার গতিকে অনেক বাড়িয়ে দিয়েছে!",
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "তানভীর আহমেদ",
    role: "উদ্যোক্তা",
    text: "নিজের স্টার্টআপের জন্য এমভিপি বানাতে এই কোর্সটি আমাকে অনেক সাহায্য করেছে। প্রম্পট ইঞ্জিনিয়ারিং পার্টটা জাস্ট প্রো!",
    avatar: "https://i.pravatar.cc/150?img=12"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-neon-purple/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">আমাদের স্টুডেন্টদের মতামত</h2>
          <div className="flex items-center justify-center gap-1 text-yellow-500">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            <span className="ml-2 text-white/70 font-medium">৪.৯/৫ রেটিং</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="glass-morphism p-8 rounded-3xl border border-white/5 relative group">
              <Quote className="absolute top-6 right-8 w-10 h-10 text-white/5 group-hover:text-neon-purple/20 transition-colors" />
              <p className="text-white/70 mb-8 relative z-10 italic">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold">{review.name}</h4>
                  <p className="text-xs text-white/40">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
