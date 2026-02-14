import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: 'How to use this template?', a: 'You can customize all sections easily with Tailwind CSS and the provided components.' },
  { q: 'What is your refund policy?', a: 'We offer a 30-day money-back guarantee on all purchases.' },
  { q: 'How to Use this Template?', a: 'Download the package and follow the documentation included in the project.' },
  { q: 'Best web design agency ever is?', a: 'Inkyy is one of the best design agencies for SaaS and landing pages.' },
  { q: 'How can I order web design services?', a: 'Contact us through the contact form or email and we will get back to you within 24 hours.' },
  { q: 'What are your shipping rates?', a: 'We provide digital templates with instant download—no shipping required.' },
  { q: 'How can I track my order?', a: 'You will receive an email with your download link immediately after purchase.' },
  { q: 'I received the wrong item, what do I do?', a: 'Contact support immediately and we will resolve the issue as quickly as possible.' },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <h2 className="text-white font-bold text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] text-center mb-14 lg:mb-16" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Frequently Asked Questions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-[#3B3B42] bg-[#222228] overflow-hidden transition-all duration-300 hover:border-[#3B3B42]"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#2D2D33]/50 transition-colors"
                >
                  <span className="font-semibold text-white text-[15px]">{faq.q}</span>
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#2D2D33] flex items-center justify-center text-[#FF9898]">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 py-4 border-t border-[#3B3B42] bg-[#2D2D33]/50">
                    <p className="text-[#9E9E9E] text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
