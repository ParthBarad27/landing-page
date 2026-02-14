import { Link } from 'react-router-dom';

export default function OrbitalCTASection() {
  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: orbital graphic */}
          <div className="lg:col-span-6 relative flex justify-center items-center min-h-[320px] lg:min-h-[380px]">
            <div className="relative w-[320px] h-[320px] lg:w-[380px] lg:h-[380px]">
              {/* Concentric orbits */}
              {[50, 90, 130, 160].map((r) => (
                <div
                  key={r}
                  className="absolute rounded-full border border-[#3B3B42]"
                  style={{ width: r * 2, height: r * 2, left: '50%', top: '50%', marginLeft: -r, marginTop: -r }}
                />
              ))}
              {/* Central infinity / cloud logo */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#222228] border-2 border-white/90 flex items-center justify-center"
              >
                <span className="text-white text-xl font-light" style={{ fontFamily: 'Poppins, sans-serif' }}>∞</span>
              </div>
              {/* Orbital icons */}
              <div className="absolute left-1/2 top-1/2 w-10 h-10 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-[#E07C3C] text-white text-lg font-bold" style={{ transform: 'translate(-50%, -50%) translate(0px, -100px)' }}>*</div>
              <div className="absolute left-1/2 top-1/2 w-11 h-11 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-[#FFC46C] text-base" style={{ transform: 'translate(-50%, -50%) translate(71px, -71px)' }}>🎧</div>
              <div className="absolute left-1/2 top-1/2 w-10 h-10 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-[#518EF8] text-white text-sm font-bold" style={{ transform: 'translate(-50%, -50%) translate(-87px, -50px)' }}>W</div>
              <div className="absolute left-1/2 top-1/2 w-4 h-4 rounded-full bg-[#8054FF]" style={{ transform: 'translate(-50%, -50%) translate(-95px, -105px)' }} />
              <div className="absolute left-1/2 top-1/2 w-3 h-3 rounded-full bg-[#FF9898]" style={{ transform: 'translate(-50%, -50%) translate(110px, -60px)' }} />
              <div className="absolute left-1/2 top-1/2 w-3 h-3 rounded-full bg-[#8054FF] opacity-90" style={{ transform: 'translate(-50%, -50%) translate(-70px, 95px)' }} />
            </div>
          </div>

          {/* Right: text + CTA */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <h3 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              We&apos;re here to guide and help you at all times
            </h3>
            <p className="text-white/90 text-base lg:text-lg mb-8 max-w-md mx-auto lg:mx-0" style={{ fontFamily: 'Poppins, sans-serif' }}>
              A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg font-semibold text-white transition-all duration-300 hover:opacity-95 hover:shadow-[0_0_24px_rgba(255,152,152,0.35)]"
              style={{ background: 'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)', fontFamily: 'Poppins, sans-serif' }}
            >
              Download
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
