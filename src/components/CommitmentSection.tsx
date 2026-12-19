import { FileText, HeartHandshake, ShieldCheck } from 'lucide-react';
import { ProductImage } from '@/components/ProductImage';

const PROCESS_STEPS = [
  {
    index: '01.',
    title: 'Lake Victoria Origin',
    detail:
      'Sourced directly from authentic freshwater fisheries for natural taste and firm texture.',
  },
  {
    index: '02.',
    title: 'Hygienic Preparation',
    detail:
      'Carefully cleaned, gutted, scaled, blanched, or deep-fried in spotless prep stations.',
  },
  {
    index: '03.',
    title: 'Food-Grade Sealing',
    detail:
      'Sealed cleanly with consistent portion sizing and clear weight labeling on every pack.',
  },
  {
    index: '04.',
    title: 'Timely Dispatch',
    detail:
      'Consistent freshness delivered on scheduled Nairobi routes and travel-ready air packs.',
  },
];

export function CommitmentSection() {
  return (
    <section className="blue-stage relative overflow-hidden py-14 text-white lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#cce5ff] uppercase">
              Our Process &amp; Commitment
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              Freshness you can trust, supporting children living with Cerebral
              Palsy.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#e6f3ff]">
              Noels Fish Delivery brings authentic freshwater fish from Lake
              Victoria alongside free-range Kenyan poultry and indigenous farm
              greens—prepared with consistency and purpose.
            </p>

            <ol className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROCESS_STEPS.map((step) => (
                <li
                  key={step.index}
                  className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm"
                >
                  <p className="font-mono text-xs font-semibold text-[#cce5ff]">
                    {step.index} {step.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/95">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-white text-[#08192b] shadow-[0_28px_60px_-24px_rgba(0,26,56,0.65)] ring-1 ring-white/25">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e2eef9]">
                <ProductImage
                  src="/images/tilapia-and-chicken-board.jpg"
                  fallbackSrc="/images/tilapia-and-chicken-board.jpg"
                  alt="Prepared whole tilapia and glazed Kienyeji chicken"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041526]/75 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-5 text-xs font-semibold text-white">
                  Cleaned, seasoned &amp; packed to order
                </p>
              </div>

              <div className="space-y-5 p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <HeartHandshake
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0066c4]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#08192b]">
                      Impact Beyond the Table
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3f5872]">
                      Every purchase with Noels Fish Delivery directly supports
                      children living with Cerebral Palsy—turning everyday
                      household meals into lasting community care.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#c4dcf2] pt-4">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#d80063]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#3f5872]">
                    Read our complete sourcing notes, specialty cuts, and
                    wholesale overview in our official Company Profile.
                  </p>
                </div>

                <a
                  href="/assets/aistudio/Noels_Company_Profile-v2_8df6e7fa.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pink-action inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Company Profile (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
