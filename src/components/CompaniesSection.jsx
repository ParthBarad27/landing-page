export default function CompaniesSection() {
  const companies = ['Smile', 'Urban', 'natural', 'WAVE', 'INXH', 'Alba'];

  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <div className="text-center mb-14 lg:mb-16">
          <h2 className="text-white font-bold text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Companies we Worked
            <br />
            <span className="text-gradient-primary">With in Since 2015</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {companies.map((company, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#3B3B42] bg-[#222228] p-6 flex items-center justify-center h-24 lg:h-28 transition-all duration-300 hover:border-[#FF9898]/50"
            >
              <span className="text-[#9E9E9E] font-semibold text-sm lg:text-base text-center">
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
