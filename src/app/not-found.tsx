import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <p className="font-mono text-xs font-semibold text-[#00529e] uppercase">
        404 · Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#08192b]">
        We could not find that page
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#3f5872]">
        The item may have moved or been updated in our catalogue. Browse our
        current selection of Lake Victoria fish, Kienyeji chicken, and farm
        produce below.
      </p>
      <Link
        href="/catalogue"
        className="pink-action mt-7 inline-flex h-11 items-center rounded-lg px-6 text-sm font-semibold transition-colors"
      >
        Explore Catalogue
      </Link>
    </div>
  );
}
