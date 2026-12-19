import { ChevronDown } from 'lucide-react';
import { InquiryForm } from '@/components/InquiryForm';
import { ProductImage } from '@/components/ProductImage';
import { SERVICES_FAQS } from '@/lib/seo';

const SERVICES = [
  {
    index: '01.',
    title: 'Retail & Wholesale Supply',
    detail:
      'Consistent supply for family tables, schools, hospitality kitchens, and institutions—available per piece, pack, or bulk crate.',
  },
  {
    index: '02.',
    title: 'Scheduled Nairobi Delivery',
    detail:
      'Planned daily routes out of our Nile Road (off Jogoo Road) and Starry Park by Westfield (Ole Dume Road, Lavington) branches ensure reliable cold-chain delivery across Nairobi.',
  },
  {
    index: '03.',
    title: 'International Travel & Air Freight',
    detail:
      'Vacuum-sealed, travel-ready deep-fried tilapia, pre-boiled Kienyeji chicken, and omena carefully packed for long-haul flights.',
  },
  {
    index: '04.',
    title: 'Hot Meal Services',
    detail:
      'Freshly prepared fish, chicken, and traditional indigenous vegetables cooked to order and delivered hot on time.',
  },
];

export function ServicesSection() {
  return (
    <div className="bg-[#fdf2f7]">
      <section className="pink-stage border-b border-white/15 text-white">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-14">
          <p className="text-xs font-semibold tracking-wider text-[#ffd6e8] uppercase">
            Convenience &amp; Reliability
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
            Tailored delivery for homes and kitchens.
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#ffe6f1]">
            Whether stocking an institutional pantry, ordering tonight&apos;s
            hot tilapia supper, or requesting sealed travel packs, every
            dispatch follows strict hygiene and weight checks.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              {/* Editorial Photography Pair */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative overflow-hidden rounded-2xl bg-[#260716] ring-1 ring-[#f0c7da]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ProductImage
                      src="/images/family-dining-table.jpg"
                      fallbackSrc="/images/family-dining-table.jpg"
                      alt="Family enjoying freshly prepared whole Lake Victoria fish platter"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f0411]/85 via-transparent to-transparent" />
                  <p className="absolute right-4 bottom-3 left-4 text-xs font-medium text-white">
                    Hot meal &amp; family table supply
                  </p>
                </div>
                <div className="relative overflow-hidden rounded-2xl bg-[#260716] ring-1 ring-[#f0c7da]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ProductImage
                      src="/images/tilapia-smoked-fried.jpg"
                      fallbackSrc="/images/tilapia-smoked-fried.jpg"
                      alt="Crispy golden deep-fried whole tilapia prepared for dispatch"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f0411]/85 via-transparent to-transparent" />
                  <p className="absolute right-4 bottom-3 left-4 text-xs font-medium text-white">
                    Travel-sealed &amp; bulk packs
                  </p>
                </div>
              </div>

              <ol className="mt-8 divide-y divide-[#ecc0d4] border-t border-b border-[#ecc0d4]">
                {SERVICES.map((service) => (
                  <li
                    key={service.index}
                    className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#b00050] sm:col-span-2 sm:pt-1">
                      {service.index}
                    </span>
                    <div className="sm:col-span-10">
                      <h2 className="text-base font-semibold text-[#1e0a14]">
                        {service.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-[#664454]">
                        {service.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:sticky lg:top-24 lg:col-span-6">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="services-faq-heading"
        className="border-t border-[#f0c7da] bg-[#fae6ef] py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#b00050] uppercase">
              Common Questions
            </p>
            <h2
              id="services-faq-heading"
              className="mt-2 font-display text-2xl font-semibold text-[#1e0a14] sm:text-3xl"
            >
              Ordering, pack sizes &amp; Nairobi delivery
            </h2>

            <div className="mt-6 divide-y divide-[#e8bed2] rounded-2xl border border-[#e8bed2] bg-white px-5 sm:px-6">
              {SERVICES_FAQS.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-[#1e0a14] marker:hidden sm:text-[15px]">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#0066c4] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-2.5 pr-6 text-sm leading-relaxed text-[#664454]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
