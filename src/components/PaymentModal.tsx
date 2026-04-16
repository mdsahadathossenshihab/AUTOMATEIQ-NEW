import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Copy, Check, ShieldCheck, MessageCircle } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const [trxId, setTrxId] = useState("");
  const [senderNumber, setSenderNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bKash");
  const [copied, setCopied] = useState(false);
  const paymentNumber = "0161818660";

  const handleCopy = () => {
    navigator.clipboard.writeText(paymentNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validatePhone = (phone: string) => {
    return /^01[3-9]\d{8}$/.test(phone);
  };

  const handleVerify = () => {
    if (!paymentMethod) {
      alert("দয়া করে পেমেন্ট মেথড সিলেক্ট করুন।");
      return;
    }
    if (!validatePhone(senderNumber)) {
      alert("দয়া করে একটি সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।");
      return;
    }
    if (trxId.length < 8) {
      alert("দয়া করে একটি সঠিক Transaction ID দিন।");
      return;
    }

    const message = `Hello, I have sent 99 TK for the AutoMateIQ course.\n\nPayment Method: ${paymentMethod}\nSender Number: ${senderNumber}\nTrxID: ${trxId}\n\nPlease verify my payment.`;
    const whatsappUrl = `https://wa.me/880161818660?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-deep-charcoal border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-white/50" />
            </button>

            <div className="p-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-neon-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-neon-blue/20">
                  <ShieldCheck className="w-8 h-8 text-neon-blue" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">পেমেন্ট করুন</h3>
                <p className="text-sm text-white/50">নিচের নম্বরে ৯৯ টাকা সেন্ড মানি করুন (Personal)</p>
              </div>

              {/* Payment Number Box */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6 flex items-center justify-between group">
                <div>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Payment Number</p>
                  <p className="text-xl font-mono font-bold text-neon-blue tracking-wider">{paymentNumber}</p>
                </div>
                <button
                  onClick={handleCopy}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5"
                >
                  {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-white/50" />}
                </button>
              </div>

              {/* Payment Method Selection */}
              <div className="mb-6">
                <label className="block text-xs text-white/40 mb-3 ml-1">পেমেন্ট মেথড সিলেক্ট করুন</label>
                <div className="grid grid-cols-2 gap-3">
                  {["bKash", "Nagad", "Rocket", "Upay"].map((method) => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all ${
                        paymentMethod === method
                          ? "bg-neon-blue/20 border-neon-blue text-neon-blue"
                          : "bg-white/5 border-white/10 text-white/50 hover:border-white/20"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Fields */}
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-xs text-white/40 mb-2 ml-1">আপনার পেমেন্ট নম্বর</label>
                  <input
                    type="tel"
                    placeholder="017XXXXXXXX"
                    value={senderNumber}
                    onChange={(e) => setSenderNumber(e.target.value.replace(/\D/g, '').slice(0, 11))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-2 ml-1">Transaction ID (TrxID)</label>
                  <input
                    type="text"
                    placeholder="TRX12345678"
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 transition-colors"
                  />
                </div>
              </div>

              {/* Verify Button */}
              <button
                onClick={handleVerify}
                className="w-full py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                পেমেন্ট ভেরিফাই করুন (WhatsApp)
              </button>

              <p className="text-[10px] text-center text-white/30 mt-6">
                পেমেন্ট করার পর হোয়াটসঅ্যাপে তথ্য পাঠালে আমরা দ্রুত আপনার অ্যাকাউন্ট ভেরিফাই করে দেব।
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
