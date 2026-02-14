import { Link } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function ComingSoonPage() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-[#18181C] flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#FF9898] opacity-15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#8054FF] opacity-15 blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">✦</span>
          </div>
          <span className="text-white font-bold text-xl">Squid</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
          Something <span className="text-gradient-primary">Awesome</span> is Coming
        </h1>
        <p className="text-[#9E9E9E] text-lg mb-10">
          We&apos;re working hard to bring you something great. Leave your email and we&apos;ll notify you when we launch.
        </p>

        <form
          onSubmit={(e) => { e.preventDefault(); console.log('Notify:', email); }}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-12"
        >
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9E9E9E]" size={20} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#222228] border border-[#3B3B42] rounded-lg pl-12 pr-4 py-3.5 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg btn-gradient font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-glow"
          >
            Notify Me <ArrowRight size={18} />
          </button>
        </form>

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#9E9E9E] hover:text-white transition-colors"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
