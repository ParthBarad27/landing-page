import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="relative py-20 lg:py-24 bg-[#18181C]" id="contact">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: wireframe globe */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-2 lg:order-1">
            <div className="relative w-full max-w-[320px] aspect-square">
              <svg viewBox="0 0 200 200" className="w-full h-full text-[#3B3B42]" fill="none" stroke="currentColor" strokeWidth="0.7">
                <circle cx="100" cy="100" r="88" />
                <ellipse cx="100" cy="100" rx="88" ry="32" />
                <ellipse cx="100" cy="100" rx="32" ry="88" />
                {[...Array(12)].map((_, i) => {
                  const a = (i * 30 * Math.PI) / 180;
                  const x1 = 100 + 88 * Math.cos(a);
                  const y1 = 100 + 32 * Math.sin(a);
                  return <line key={i} x1={x1} y1={y1} x2={100 - 88 * Math.cos(a)} y2={100 - 32 * Math.sin(a)} />;
                })}
                {[...Array(7)].map((_, i) => {
                  const y = 20 + i * 26;
                  const dy = (y - 100) / 32;
                  const rx = dy * dy <= 1 ? 88 * Math.sqrt(1 - dy * dy) : 0;
                  return <ellipse key={i} cx="100" cy={y} rx={rx} ry="8" />;
                })}
              </svg>
              {/* Subtle blurred circles behind globe */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-3/4 h-3/4 rounded-full bg-[#222228]/40 blur-3xl" />
              </div>
            </div>
          </div>

          {/* Right: Get In Touch form */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="text-white font-bold text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Get In Touch
            </h2>
            <p className="text-[#9E9E9E] text-base lg:text-[18px] mb-8 max-w-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
              A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border border-[#3B3B42] rounded-lg px-4 py-3.5 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition"
                  placeholder="Your Email"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border border-[#3B3B42] rounded-lg px-4 py-3.5 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition"
                  placeholder="Name"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full bg-[#1A1A1A] border border-[#3B3B42] rounded-lg px-4 py-3.5 text-white placeholder-[#6B6B6B] focus:border-[#FF9898] focus:outline-none focus:ring-2 focus:ring-[#FF9898]/20 transition resize-none"
                  placeholder="Name"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg font-semibold text-white transition-all duration-300 hover:opacity-95 hover:shadow-[0_0_24px_rgba(255,152,152,0.3)]"
                style={{ background: 'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)', fontFamily: 'Poppins, sans-serif' }}
              >
                Get in Touch
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
