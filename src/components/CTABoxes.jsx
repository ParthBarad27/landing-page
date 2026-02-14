import { Link } from 'react-router-dom';

export default function CTABoxes() {
  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="rounded-2xl p-8 md:p-12 flex flex-col justify-center bg-gradient-primary text-white">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              We&apos;re here to guide and help you at all times
            </h3>
            <p className="text-white/90 text-base lg:text-lg mb-8 max-w-md">
              A good design is not only aesthetically pleasing, but also functional.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#18181C] text-white font-semibold w-fit hover:bg-[#222228] transition-colors"
            >
              Download
            </Link>
          </div>

          <div className="relative rounded-2xl border border-[#3B3B42] bg-[#222228] p-8 md:p-12 flex flex-col justify-center overflow-hidden card-base">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-primary opacity-[0.08] blur-3xl rounded-full pointer-events-none" />
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 relative z-10">
              We&apos;re here to guide and help you at all times
            </h3>
            <p className="text-[#9E9E9E] text-base lg:text-lg mb-8 max-w-md relative z-10">
              A good design is not only aesthetically pleasing, but also functional.
            </p>
            <Link
              to="/signup"
              className="relative z-10 inline-flex items-center justify-center px-6 py-3 rounded-lg btn-gradient font-semibold text-white w-fit transition-all duration-300 hover:scale-[1.02] hover:shadow-glow"
            >
              Download
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
