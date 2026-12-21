// Quiet site footer (audit D-03, copy approved 2026-12-21): a way onward from the end of every page.
const links = [
  { label: "Email", href: "mailto:julian.mazaira@gmail.com" },
  { label: "Resume", href: "/assets/resume/JulianBuilds_Resume.pdf", download: "Resume_Julian_Mazaira.pdf" },
  { label: "GitHub", href: "https://github.com/mazairaj", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/julian-mazaira-51386399/", external: true },
];

const Footer = () => (
  <footer className="container mx-auto border-t border-white/10 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-white/60">
    <p>Designed and built by Julian Mazaira, in code.</p>
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            download={l.download}
            {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center min-h-[32px] hover:text-accent transition-colors"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </footer>
);

export default Footer;
