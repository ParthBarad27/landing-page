import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';

/**
 * Preview page – matches Figma frame node 408-4253 (SaaS template preview).
 * Same layout as homepage hero: left copy + right dashboard card, full width.
 */
export default function PreviewPage() {
  return (
    <div className="min-h-screen bg-[#18181C]">
      <Navigation />

      {/* Exact same hero/preview layout as Figma preview frame */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute top-[8%] left-[2%] w-[280px] h-[280px] rounded-full bg-[#FF9898] opacity-[0.22] mix-blend-screen blur-[90px] pointer-events-none" />
        <div className="absolute bottom-[12%] right-[4%] w-[340px] h-[340px] rounded-full bg-[#8054FF] opacity-[0.28] mix-blend-screen blur-[110px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left">
              <h1 className="font-bold text-white leading-[1.15] tracking-tight mb-5 text-[2.75rem] sm:text-[3rem] lg:text-[3.25rem] xl:text-[3.75rem]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Beautiful Landing Page
                <br />
                <span className="text-gradient-primary">Design for You</span>
              </h1>
              <p className="text-[#9E9E9E] text-base lg:text-[18px] leading-[1.6] max-w-[480px] mx-auto lg:mx-0 mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
                A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
              </p>
              <div className="flex justify-center lg:justify-start">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg font-semibold text-white text-[15px] transition-all duration-300 hover:opacity-95 hover:shadow-[0_0_24px_rgba(255,152,152,0.35)]"
                  style={{ background: 'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)' }}
                >
                  Download Template
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[560px] rounded-[20px] border border-[#3B3B42] bg-[#222228] p-4 sm:p-5 shadow-[0_24px_48px_rgba(0,0,0,0.4)]">
                <div className="absolute -inset-[1px] rounded-[20px] opacity-40 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(255,152,152,0.15) 0%, transparent 50%, rgba(128,84,255,0.15) 100%)' }} />
                <div className="relative grid grid-cols-3 gap-3">
                  <div className="col-span-2 rounded-xl bg-[#2D2D33] border border-[#3B3B42] h-[120px] sm:h-[132px] flex items-center justify-center">
                    <div className="w-9 h-9 rounded-lg border-2 border-[#3B3B42] bg-[#222228]" />
                  </div>
                  <div className="rounded-xl bg-[#2D2D33] border border-[#3B3B42] h-[120px] sm:h-[132px] flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full border-2 border-[#FF9898]/40 bg-[#8054FF]/20" />
                  </div>
                  <div className="rounded-xl bg-[#2D2D33] border border-[#3B3B42] h-[100px] sm:h-[108px] flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF9898]" />
                  </div>
                  <div className="col-span-2 rounded-xl bg-[#2D2D33] border border-[#3B3B42] h-[100px] sm:h-[108px] flex items-center justify-center px-4">
                    <div className="w-full space-y-2">
                      <div className="h-1.5 bg-[#3B3B42] rounded-full w-3/4" />
                      <div className="h-1.5 bg-[#3B3B42] rounded-full w-1/2" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
