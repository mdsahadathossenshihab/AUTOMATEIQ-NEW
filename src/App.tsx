/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Curriculum from "./components/Curriculum";
import Pricing from "./components/Pricing";
import TargetAudience from "./components/TargetAudience";
import Payment from "./components/Payment";
import FAQ from "./components/FAQ";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import StickyEnroll from "./components/StickyEnroll";
import WhatsAppButton from "./components/WhatsAppButton";
import PaymentModal from "./components/PaymentModal";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-deep-charcoal selection:bg-neon-blue selection:text-deep-charcoal">
      <Header onEnroll={openModal} />
      <main>
        <Hero onEnroll={openModal} />
        <Stats />
        <Curriculum />
        <Pricing onEnroll={openModal} />
        <TargetAudience />
        <Testimonials />
        <Payment />
        <FAQ />
      </main>
      <Footer />
      
      {/* Floating Elements */}
      <StickyEnroll onEnroll={openModal} />
      <WhatsAppButton />
      
      {/* Payment Modal */}
      <PaymentModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
