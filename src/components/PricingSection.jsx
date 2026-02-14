import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Diamond, Gem, Crown } from 'lucide-react';

const plans = [
  {
    name: 'Silver Package',
    icon: Diamond,
    price: 40,
    features: ['100+ Free Template', '10 Team Members', 'Priority Support', 'Premium Features', '50 Integrations'],
  },
  {
    name: 'Golden Package',
    icon: Gem,
    price: 70,
    features: ['100+ Free Template', '10 Team Members', 'Priority Support', 'Premium Features', '50 Integrations'],
  },
  {
    name: 'Premium Package',
    icon: Crown,
    price: 120,
    features: ['100+ Free Template', '10 Team Members', 'Priority Support', 'Premium Features', '50 Integrations'],
  },
];

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-14 lg:mb-16">
          <h2 className="text-white font-bold text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Pricing
          </h2>
          <div className="flex rounded-full p-1 bg-[#222228] border border-[#3B3B42]">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                !isYearly ? 'bg-gradient-primary text-white' : 'text-[#9E9E9E] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                isYearly ? 'bg-gradient-primary text-white' : 'text-[#9E9E9E] hover:text-white'
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <div
                key={index}
                className="card-base p-8 flex flex-col hover:border-[#FF9898]/50 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: 'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)' }}
                >
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-6">{plan.name}</h3>
                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-[#9E9E9E] text-sm">
                      <Check size={18} className="text-[#FF9898] flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[#3B3B42] pt-6">
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-white">${plan.price}</span>
                    <span className="text-[#9E9E9E] text-sm"> /mo</span>
                  </div>
                  <Link
                    to="/signup"
                    className="block w-full py-3 rounded-lg btn-gradient text-center font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-glow"
                  >
                    Signup Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
