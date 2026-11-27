import { DATA } from "@/data/resume";
import Link from "next/link";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/#projects" },
  { label: "Gallery", href: "/#archive" },
  { label: "Writing", href: DATA.contact.social.Medium.url },
  { label: "Contact", href: "/#contact" },
];

function dateline() {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

export function TopNav() {
  return (
    <nav className="flex items-center justify-between gap-4 border-b-2 border-ink py-3">
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mast text-[13px] font-semibold uppercase tracking-[0.08em] sm:gap-x-8">
        {LINKS.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="underline-offset-4 decoration-2 decoration-sindoor hover:underline"
              {...(l.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="hidden border-l-2 border-ink pl-4 text-right font-type text-[11px] uppercase leading-tight tracking-wider md:block">
        Kolkata edition
        <br />
        {dateline()}
      </p>
    </nav>
  );
}
