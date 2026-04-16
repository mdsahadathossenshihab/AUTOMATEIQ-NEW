import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "কোর্সটি কি রেকর্ডেড?",
    a: "হ্যাঁ, এটি একটি প্রি-রেকর্ডেড ভিডিও কোর্স। আপনি আপনার সুবিধামতো যেকোনো সময় ভিডিওগুলো দেখতে পারবেন।"
  },
  {
    q: "আমি কি সার্টিফিকেট পাব?",
    a: "হ্যাঁ, সফলভাবে কোর্সটি শেষ করার পর আপনি একটি প্রফেশনাল সার্টিফিকেট পাবেন যা আপনার প্রোফাইলে যুক্ত করতে পারবেন।"
  },
  {
    q: "কোর্সের অ্যাক্সেস কতদিন থাকবে?",
    a: "একবার এনরোল করলে আপনি লাইফটাইম অ্যাক্সেস পাবেন। অর্থাৎ ভিডিওগুলো চিরকাল আপনার ড্যাশবোর্ডে থাকবে।"
  },
  {
    q: "কোনো সমস্যা হলে সাপোর্ট পাব কীভাবে?",
    a: "আমাদের একটি ডেডিকেটেড সাপোর্ট কমিউনিটি আছে যেখানে আপনি আপনার প্রশ্ন করতে পারেন। আমাদের মেন্টররা ২৪/৭ আপনাকে সাহায্য করবে।"
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex p-3 rounded-2xl bg-neon-blue/10 text-neon-blue mb-4">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">সাধারণ জিজ্ঞাসা (FAQ)</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-morphism rounded-2xl border border-white/5 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-lg">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openIndex === index ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-white/60 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
