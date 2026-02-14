import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Jane Doe',
    title: 'CEO of Inkyy.com',
    rating: 5,
    text: 'Designers need to have a strong understanding of the principles of design in order to create effective solutions. They must also be aware of the latest trends and technologies so that they can stay ahead of the curve.',
  },
  {
    name: 'Alex Johnson',
    title: 'Product Lead, TechCo',
    rating: 5,
    text: 'This template is amazing! It helped us launch our product in half the time. Great quality and support.',
  },
  {
    name: 'Sarah Chen',
    title: 'Founder, StartupXYZ',
    rating: 5,
    text: 'Outstanding design system! Easy to customize and very professional looking components.',
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <h2 className="text-white font-bold text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] text-center mb-14 lg:mb-16" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Testimonials
        </h2>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-10">
          <button
            onClick={prev}
            className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border border-[#3B3B42] bg-[#222228] text-white hover:border-[#FF9898] hover:shadow-glow transition-all duration-300 flex-shrink-0"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="card-base p-8 md:p-10 lg:p-12 max-w-2xl w-full hover:border-[#FF9898]/50 transition-all duration-300">
            <div className="flex gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} size={22} className="text-[#FFC46C] fill-[#FFC46C]" />
              ))}
            </div>
            <p className="text-[#E0E0E0] text-lg leading-relaxed mb-8">
              &ldquo;{current.text}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">
                  {current.name.split(' ').map((n) => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-semibold text-white">{current.name}</p>
                <p className="text-[#9E9E9E] text-sm">{current.title}</p>
              </div>
            </div>
          </div>

          <button
            onClick={next}
            className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border border-[#3B3B42] bg-[#222228] text-white hover:border-[#FF9898] hover:shadow-glow transition-all duration-300 flex-shrink-0"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-gradient-primary'
                  : 'w-2 bg-[#3B3B42] hover:bg-[#494955]'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <div className="lg:hidden flex justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="px-6 py-2.5 rounded-lg border border-[#3B3B42] bg-[#222228] text-white font-medium hover:border-[#FF9898] transition-colors"
          >
            Previous
          </button>
          <button onClick={next} className="px-6 py-2.5 rounded-lg btn-gradient font-medium">
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
