import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative min-h-[100svh] grid place-items-center overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid mask-fade" />
      <div className="container-custom text-center">
        <p className="text-gradient font-display text-7xl sm:text-8xl font-semibold tracking-tight">404</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-fg">This page doesn&apos;t exist</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          The link may be old or mistyped. Everything is on the home page, and the resume has its own page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Go to the portfolio
          </Link>
          <Link href="/resume" className="btn-secondary">
            View resume
          </Link>
        </div>
      </div>
    </section>
  );
}
