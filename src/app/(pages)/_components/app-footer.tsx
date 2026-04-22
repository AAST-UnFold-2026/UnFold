import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";

export default function AppFooter() {
  const studentLinks = [
    { label: "Dashboard", href: "/student/dashboard" },
    { label: "Career Roadmap", href: "/student/roadmap" },
    { label: "Browse Tasks", href: "/student/alltasks" },
    { label: "Create CV", href: "/student/profile/ats" },
  ];

  const companyLinks = [
    { label: "Dashboard", href: "/company/dashboard" },
    { label: "Post a Task", href: "/company/dashboard" },
    { label: "Find Talent", href: "/company/dashboard" },
    { label: "Conduct Interviews", href: "/company/dashboard" },
  ];

  const generalLinks = [
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "About Us", href: "/about" },
    { label: "Customer Reviews", href: "#" },
    { label: "Partners", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ];

  return (
    <footer className="mt-20" style={{ background: "var(--shell-bg)", color: "var(--shell-on-primary)" }}>
      <div className="mx-auto max-w-[1728px] px-8 py-14 md:px-14 md:py-16">
        <div className="mx-auto mb-10 flex max-w-[760px] flex-col items-center gap-4 text-center">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">UNFOLD</h2>
          <p className="text-lg font-semibold leading-tight md:text-2xl" style={{ color: "var(--shell-on-primary)" }}>
            Bridging Education and Industry through real-world experience
          </p>
        </div>

        <div className="mx-auto mb-12 h-[3px] w-full max-w-[973px] rounded-full" style={{ background: "var(--shell-on-primary-subtle)" }} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_auto]">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
            <section>
              <h3 className="mb-6 text-2xl font-semibold">For Students</h3>
              <ul className="space-y-4">
                {studentLinks.map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="text-[17px] font-semibold transition-colors hover:opacity-100" style={{ color: "var(--shell-on-primary-muted)" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="mb-6 text-2xl font-semibold">For Companies</h3>
              <ul className="space-y-4">
                {companyLinks.map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="text-[17px] font-semibold transition-colors hover:opacity-100" style={{ color: "var(--shell-on-primary-muted)" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="mb-6 text-2xl font-semibold">Links</h3>
              <ul className="space-y-3">
                {generalLinks.map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="text-[17px] font-semibold transition-colors hover:opacity-100" style={{ color: "var(--shell-on-primary-muted)" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="flex max-w-[417px] flex-col items-center text-center lg:items-end lg:text-right">
            <div className="mb-8 flex items-center gap-8" style={{ color: "var(--shell-on-primary-muted)" }}>
              <Link href="#" aria-label="Instagram" className="transition-transform hover:scale-110">
                <Instagram size={40} strokeWidth={2.1} />
              </Link>
              <Link href="#" aria-label="Youtube" className="transition-transform hover:scale-110">
                <Youtube size={40} strokeWidth={2.1} />
              </Link>
              <Link href="#" aria-label="Facebook" className="transition-transform hover:scale-110">
                <Facebook size={40} strokeWidth={2.1} />
              </Link>
            </div>

            <h3 className="mb-3 text-[25px] font-semibold">Never Miss an Opportunity!</h3>
            <p className="mb-5 max-w-[417px] text-base" style={{ color: "var(--shell-on-primary-muted)" }}>
              Be the first to know when new tasks and internships are available on Unfold.
            </p>

            <div className="w-full max-w-[395px] overflow-hidden rounded-xl border bg-card" style={{ borderColor: "var(--shell-on-primary-border)" }}>
              <div className="flex h-[55px] items-center">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="h-full flex-1 bg-transparent px-5 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button
                  type="button"
                  className="h-full w-[110px] text-lg font-medium transition-[filter] hover:brightness-110"
                  style={{ background: "var(--shell-cta-bg)", color: "var(--shell-on-primary)" }}
                >
                  Submit
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-14 text-center text-[15px]" style={{ color: "var(--shell-on-primary-muted)" }}>
          © 2026 UNFOLD. All Right Reserved
          <span className="mx-2">|</span>
          <Link href="#" className="hover:opacity-100">Privacy Policy</Link>
          <span className="mx-2">|</span>
          <Link href="#" className="hover:opacity-100">Terms and Conditions</Link>
          <span className="mx-2">|</span>
          <Link href="#" className="hover:opacity-100">Site Index</Link>
        </div>
      </div>
    </footer>
  );
}
