import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-mist">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-sm text-slate sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl text-ink">Stillwater</p>
          <p className="mt-2 max-w-sm leading-6">Prayer, encouragement, and quiet routines for everyday peace.</p>
        </div>
        <nav aria-label="Footer guide navigation" className="grid gap-3">
          <Link href="/prayer-for-anxiety" className="hover:text-ink">
            Prayer for Anxiety
          </Link>
          <Link href="/prayer-before-sleep" className="hover:text-ink">
            Prayer Before Sleep
          </Link>
          <Link href="/bible-verses-for-stress" className="hover:text-ink">
            Bible Verses for Stress
          </Link>
          <Link href="/prayer-for-family" className="hover:text-ink">
            Prayer for Family
          </Link>
        </nav>
        <nav aria-label="Footer site navigation" className="grid gap-3">
          <Link href="/#prayer" className="hover:text-ink">
            Prayer
          </Link>
          <Link href="/blog" className="hover:text-ink">
            Journal
          </Link>
          <Link href="/about" className="hover:text-ink">
            About
          </Link>
          <Link href="/privacy-policy" className="hover:text-ink">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Terms
          </Link>
        </nav>
      </div>
      <div className="border-t border-ink/5 px-5 py-5 text-center text-xs text-soft sm:px-8">
        <p>Stillwater offers devotional encouragement and is not a substitute for professional care.</p>
      </div>
    </footer>
  );
}
