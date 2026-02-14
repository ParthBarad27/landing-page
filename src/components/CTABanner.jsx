import { Link } from 'react-router-dom';

export default function CTABanner() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden text-white" style={{ background: 'linear-gradient(135.66deg, #FF9898 14.73%, #8054FF 86.33%)' }}>
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>

      {/* World map graphic - right side, thin horizontal concentric lines (dark purple) */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 lg:w-2/5 opacity-30 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="xMaxYMid meet" fill="none">
          {[...Array(12)].map((_, i) => (
            <path
              key={i}
              d={`M 0 ${80 + i * 24} Q 200 ${60 + i * 28} 400 ${80 + i * 24}`}
              stroke="rgba(60,40,80,0.6)"
              strokeWidth="0.8"
              fill="none"
            />
          ))}
          {[...Array(8)].map((_, i) => (
            <path
              key={`v-${i}`}
              d={`M ${50 + i * 45} 0 Q ${50 + i * 45} 200 ${50 + i * 45} 400`}
              stroke="rgba(60,40,80,0.4)"
              strokeWidth="0.6"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <div className="max-w-2xl">
          <p className="text-white/80 text-sm lg:text-base mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Love our Our Tool?
          </p>
          <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-bold mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Fell Free to Join our
            <br />
            15 Days Free Trial
          </h2>
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#18181C] text-white font-bold transition-all duration-300 hover:bg-[#222228] hover:shadow-xl"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Download Template
          </Link>
        </div>
      </div>
    </section>
  );
}
