import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import {
  buildWhatsAppOrderUrl,
  COMPANY_BRANCHES,
  COMPANY_PHONE_DISPLAY,
  SHOP_BASE_URL,
  SHOP_HOST,
} from '@/lib/format';

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="blue-footer border-t border-white/15 py-12 text-sm text-[#d6e8fb]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark inverted size="footer" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#d6e8fb]/90">
              Delivering freshness on every meal. Lake Victoria fish, free-range
              Kienyeji chicken, and indigenous farm produce prepared in Nairobi.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Direct Order Desk
            </h3>
            <dl className="mt-3 space-y-3 text-sm">
              {COMPANY_BRANCHES.map((branch) => (
                <div key={branch.name}>
                  <dt className="text-[11px] font-semibold tracking-wide text-white/90 uppercase">
                    {branch.name}
                  </dt>
                  <dd className="mt-0.5 text-[#d6e8fb]/90">
                    {branch.fullAddress}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="sr-only">Phone and WhatsApp</dt>
                <dd>
                  <a
                    href={buildWhatsAppOrderUrl(
                      'Hello Noels Fish Delivery, I would like to place an order.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pink-action inline-flex h-9 items-center rounded-lg px-3.5 font-mono text-xs font-semibold ring-1 ring-white/25 transition-colors"
                  >
                    {COMPANY_PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Explore
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/catalogue"
                  className="transition-colors hover:text-white"
                >
                  Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  Services &amp; Wholesale
                </Link>
              </li>
              <li>
                <Link
                  href="/our-standard"
                  className="transition-colors hover:text-white"
                >
                  Our Standard
                </Link>
              </li>
              <li>
                <a
                  href={SHOP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {SHOP_HOST}
                </a>
              </li>
              <li>
                <a
                  href="/assets/aistudio/Noels_Company_Profile-v2_8df6e7fa.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Company Profile (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#d6e8fb]/75 sm:flex-row sm:items-center">
          <p>© 2026 Noels Fish Delivery. All rights reserved.</p>
          <p>Fresh Fish, Swift Delivery</p>
        </div>
      </div>
    </footer>
  );
}
