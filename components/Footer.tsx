import { personalInfo } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink py-10 text-sm text-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <p>© {new Date().getFullYear()} Om Bansal</p>
        <div className="flex gap-6">
          <a className="hover:text-flame" href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="hover:text-flame" href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-flame" href={personalInfo.socials.email}>
            Email
          </a>
          <a className="hover:text-flame" href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
