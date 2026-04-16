import { useState } from "react";
import { CreditCard, Wallet, ShieldCheck, MessageCircle, Copy, Check } from "lucide-react";

export default function Payment() {
  const [trxId, setTrxId] = useState("");
  const [senderNumber, setSenderNumber] = useState("");
  const [copied, setCopied] = useState(false);
  const paymentNumber = "0161818660";

  const handleCopy = () => {
    navigator.clipboard.writeText(paymentNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVerify = () => {
    if (!trxId || !senderNumber) {
      alert("দয়া করে Transaction ID এবং আপনার নম্বরটি দিন।");
      return;
    }

    const message = `Hello, I have sent 99 TK for the AutoMateIQ course.\n\nSender Number: ${senderNumber}\nTrxID: ${trxId}\n\nPlease verify my payment.`;
    const whatsappUrl = `https://wa.me/880161818660?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="payment-section" className="py-24 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">পেমেন্ট ও এনরোলমেন্ট</h2>
        
        <div className="max-w-3xl mx-auto glass-morphism rounded-3xl p-8 md:p-12 border border-white/10">
          <div className="mb-10">
            <p className="text-white/60 mb-4">নিচের যেকোনো মাধ্যমে ৯৯ টাকা সেন্ড মানি করুন:</p>
            <div className="flex flex-wrap justify-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex flex-col items-center gap-2">
                <div className="px-4 py-2 bg-pink-600 rounded-lg font-bold text-white text-sm">bKash</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="px-4 py-2 bg-orange-600 rounded-lg font-bold text-white text-sm">Nagad</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="px-4 py-2 bg-purple-700 rounded-lg font-bold text-white text-sm">Rocket</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="px-4 py-2 bg-blue-600 rounded-lg font-bold text-white text-sm">Upay</div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-neon-blue/10 border border-neon-blue/30 rounded-xl relative group">
              <p className="text-neon-blue font-mono text-2xl font-bold tracking-wider">{paymentNumber}</p>
              <p className="text-xs text-white/40 mt-1">(Personal Number)</p>
              <button
                onClick={handleCopy}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-white/50" />}
              </button>
            </div>
          </div>

          <div className="space-y-6 text-white/70">
            <div className="flex items-center justify-center gap-3 text-neon-cyan">
              <ShieldCheck className="w-6 h-6" />
              <span className="font-bold">১০০% নিরাপদ পেমেন্ট</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div>
                <label className="block text-xs text-white/40 mb-2 ml-1">আপনার পেমেন্ট নম্বর</label>
                <input
                  type="text"
                  placeholder="017XXXXXXXX"
                  value={senderNumber}
                  onChange={(e) => setSenderNumber(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-2 ml-1">Transaction ID (TrxID)</label>
                <input
                  type="text"
                  placeholder="TRX12345678"
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 transition-colors"
                />
              </div>
            </div>

            <p className="text-sm leading-relaxed">
              পেমেন্ট করার পর উপরের তথ্যগুলো দিয়ে নিচের বাটনে ক্লিক করে হোয়াটসঅ্যাপে ভেরিফাই করুন।
            </p>
            
            <button 
              onClick={handleVerify}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#128C7E] transition-all shadow-lg w-full md:w-auto justify-center"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              পেমেন্ট ভেরিফাই করুন (WhatsApp)
            </button>

            <div className="pt-6 border-t border-white/5">
              <p className="text-sm">যেকোনো সমস্যায় আমাদের সাপোর্ট টিমে যোগাযোগ করুন</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
