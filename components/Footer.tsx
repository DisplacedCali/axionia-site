import Link from "next/link";
import Logo from "./Logo";
import Subscribe from "./Subscribe";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14">
        <div className="grid md:grid-cols-[1.2fr_auto_auto] gap-10 md:gap-16">
          <div>
            <Logo size={26} withWordmark />
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-gray-cool max-w-[240px]">
              Independent analysis of employee benefit programs
            </p>
            <div className="mt-8">
              <Subscribe />
            </div>
          </div>

          <div className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-warm">
            <span className="text-gray-cool">Company</span>
            <Link href="/about" className="hover:text-navy">About</Link>
            <Link href="/research" className="hover:text-navy">Research</Link>
            <Link href="/contact" className="hover:text-navy">Contact</Link>
            <Link href="/privacy" className="hover:text-navy">Privacy</Link>
          </div>

          <div className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-warm">
            <span className="text-gray-cool">Product</span>
            <a href="/deck" className="hover:text-navy">Buyer deck</a>
            <a href="/benefits-brief.pdf" className="hover:text-navy">One-page brief (PDF)</a>
            <Link href="/advisory" className="hover:text-navy">Advisory</Link>
            <Link href="/platform" className="hover:text-navy">Platform</Link>
            <Link href="/who-its-for" className="hover:text-navy">Who It&rsquo;s For</Link>
            <Link href="/platform/outputs" className="hover:text-navy">What You Receive</Link>
            <Link href="/methodology" className="hover:text-navy">Methodology</Link>
            <Link href="/where-we-fit" className="hover:text-navy">Where We Fit</Link>
            <Link href="/check-a-claim" className="hover:text-navy">Check A Claim</Link>
            <Link href="/example-report.html" className="hover:text-navy">Worked Report</Link>
            <Link href="/research" className="hover:text-navy">Research</Link>
            <Link href="/pricing" className="hover:text-navy">Pricing</Link>
            <Link href="/login" className="hover:text-navy">Client Login</Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 pb-10 font-mono text-[9px] tracking-[0.1em] text-gray-cool">
        © {new Date().getFullYear()} Axionia. All rights reserved.
      </div>
    </footer>
  );
}
