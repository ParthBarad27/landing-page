import { LayoutGrid, Layers, Palette, Shirt, Gift, ExternalLink } from 'lucide-react';

const features = [
  { icon: LayoutGrid, gradientIcon: false }, // document/nested box
  { icon: Layers, gradientIcon: false },    // stack of layers
  { icon: Palette, gradientIcon: true },     // gradient icon (purple, pink, orange)
  { icon: Shirt, gradientIcon: false },      // T-shape / hanger
  { icon: Gift, gradientIcon: false },       // ribbons / bow
  { icon: ExternalLink, gradientIcon: false }, // square with arrow
].map((f) => ({
  ...f,
  title: 'Fully Customizable',
  desc: 'A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem',
}));

export default function FeatureBoxes() {
  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <div className="mb-14 lg:mb-16 text-left">
          <h2 className="text-white font-bold text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Feature Boxes
          </h2>
          <p className="text-[#9E9E9E] text-base lg:text-[18px] max-w-[600px]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="rounded-2xl border border-[#3B3B42] bg-[#222228] p-8 hover:border-[#8054FF] transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 ${
                    feature.gradientIcon
                      ? ''
                      : 'bg-[#2D2D33]'
                  }`}
                  style={feature.gradientIcon ? { background: 'linear-gradient(135deg, #8054FF 0%, #FF9898 50%, #FFC46C 100%)' } : undefined}
                >
                  <Icon size={26} className="text-white" strokeWidth={2} />
                </div>
                <h3 className="text-white font-bold text-xl mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>{feature.title}</h3>
                <p className="text-[#9E9E9E] text-[15px] leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
