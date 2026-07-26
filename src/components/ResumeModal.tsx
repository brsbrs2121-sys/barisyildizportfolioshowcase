import { X, Copy, Check, Printer } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    const resumeText = `BARIS YILDIZ - SOFTWARE DEVELOPER
brsbrs2121@gmail.com 
github.com/brsbrs2121-sys | linkedin.com/in/brsyldz

PROFILE
Software Developer passionate about building scalable web and mobile applications using modern technologies. Experienced in JavaScript, React, Node.js, Firebase and REST APIs with hands-on experience delivering commercial and freelance projects. Passionate about learning new technologies and building products that solve real-world problems.

TECHNICAL SKILLS
- Languages: JavaScript, Java, Swift (Basic)
- Frontend: React, HTML5, CSS3
- Backend: Node.js, Express.js, PHP (Basic)
- Mobile: Capacitor, Swift (Basic), Flutter (Learning)
- Cloud & Database: Firebase Authentication, Firestore, Cloud Storage
- Tools: Git, GitHub, VS Code, Android Studio, Xcode
- Concepts: REST APIs, Authentication, Responsive Design, UI/UX, Git Workflow

EXPERIENCE
Freelance Software Developer | Jul 2023 — Present
- Developed responsive web applications using React and JavaScript.
- Built business websites, dashboards and client-focused web solutions.
- Integrated Firebase services and REST APIs.
- Implemented authentication systems and responsive user interfaces.
- Worked directly with clients to gather requirements and deliver complete projects.

IT Intern | 2024
- Assisted with software installation and computer configuration.
- Troubleshot hardware and software issues.
- Maintained computer laboratory systems.
- Supported users with basic IT operations.

EDUCATION
Associate Degree in Computer Programming
Istanbul Aydin University | 2023 — 2025

PROJECTS
- Hasan Ongen Mobile Application (Hasan Ongen Beauty Saloon): Developed a cross-platform mobile application. Implemented Firebase Authentication and user management. Built responsive user interfaces and workflows. Published on App Store and Google Play.
- VoidyGames Platform (VoidyGameStudio): Developed frontend components for an online gaming platform. Built responsive layouts and integrated backend services.
- ZazaGutter Website (ZazagutterLLC): Developed a responsive business website. Improved usability and mobile compatibility.
- GS Gutter Website (GsGutterLLC): Developed a corporate website focused on responsive design. Optimized layout and user experience.
- NewMarketplaceApp (Ongoing): Developing a marketplace platform to reduce food waste. Designing authentication, listings, order flows, and user roles.

LANGUAGES
- Turkish: Native
- English: Professional Working Proficiency`;

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#090909]/40 backdrop-blur-md dark:bg-black/60"
        id="resume-backdrop"
      />

      {/* Sheet */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
        id="resume-sheet"
      >
        {/* Header toolbar */}
        <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4 dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">Interactive CV</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50 active:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
              title="Copy Plain Text"
              id="btn-copy-resume"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy text</span>
                </>
              )}
            </button>

            <a
              href="/barisyildizcv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50 active:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
              title="Print or Save PDF"
              id="btn-print-resume"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </a>

            <button
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-500 transition hover:bg-neutral-50 hover:text-neutral-800 dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-100"
              id="btn-close-resume"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Content Box (Beautiful, scrollable layout) */}
        <div className="max-h-[calc(85vh-70px)] overflow-y-auto px-8 py-10 md:px-12 print:max-h-none print:overflow-visible print:p-0">
          <div className="space-y-8 text-left text-neutral-800 dark:text-neutral-200 print:text-black">
            {/* Header */}
            <div className="border-b border-neutral-100 pb-6 dark:border-neutral-800/80 print:border-neutral-300 print:pb-4">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white print:text-black">
                Baris Yildiz
              </h1>
              <p className="mt-1 font-mono text-sm tracking-wide text-neutral-500 dark:text-neutral-400">
                Software Developer
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                <span>brsbrs2121@gmail.com</span>
                <span className="text-neutral-300 dark:text-neutral-700 print:inline">•</span>
                <span>Istanbul, Turkey</span>
                <span className="text-neutral-300 dark:text-neutral-700 print:inline">•</span>
                <a
                  href="https://github.com/brsbrs2121-sys"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-neutral-800 dark:hover:text-neutral-200 underline underline-offset-2"
                >
                  github.com/brsbrs2121-sys
                </a>
                <span className="text-neutral-300 dark:text-neutral-700 print:inline">•</span>
                <a
                  href="https://www.linkedin.com/in/brsyldz"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-neutral-800 dark:hover:text-neutral-200 underline underline-offset-2"
                >
                  linkedin.com/in/brsyldz
                </a>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="space-y-2">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 print:text-neutral-500">
                Profile
              </h2>
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 print:text-neutral-800">
                Software Developer passionate about building scalable web and mobile applications using modern technologies. Experienced in JavaScript, React, Node.js, Firebase and REST APIs with hands-on experience delivering commercial and freelance projects. Passionate about learning new technologies and building products that solve real-world problems.
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 print:text-neutral-500">
                Experience
              </h2>

              <div className="space-y-6">
                {/* Job 1 */}
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white print:text-black">
                      Freelance Software Developer
                    </h3>
                    <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                      Jul 2025 — Present
                    </span>
                  </div>
                  <ul className="list-inside list-disc space-y-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 print:text-neutral-800 pl-1">
                    <li>Developed responsive web applications using React and JavaScript.</li>
                    <li>Built business websites, dashboards and client-focused web solutions.</li>
                    <li>Integrated Firebase services and REST APIs.</li>
                    <li>Implemented authentication systems and responsive user interfaces.</li>
                    <li>Worked directly with clients to gather requirements and deliver complete projects.</li>
                  </ul>
                </div>

                {/* Job 2 */}
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white print:text-black">
                      IT Intern
                    </h3>
                    <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                      2025
                    </span>
                  </div>
                  <ul className="list-inside list-disc space-y-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 print:text-neutral-800 pl-1">
                    <li>Assisted with software installation and computer configuration.</li>
                    <li>Troubleshot hardware and software issues.</li>
                    <li>Maintained computer laboratory systems.</li>
                    <li>Supported users with basic IT operations.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Detailed Skills based on Overleaf */}
            <div className="space-y-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 print:text-neutral-500">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 text-xs text-neutral-600 dark:text-neutral-400 print:text-neutral-800 pl-1">
                <div><strong>Languages:</strong> JavaScript, Java, Swift (Basic)</div>
                <div><strong>Frontend:</strong> React, HTML5, CSS3</div>
                <div><strong>Backend:</strong> Node.js, Express.js, PHP (Basic)</div>
                <div><strong>Mobile:</strong> Capacitor, Swift (Basic), Flutter (Learning)</div>
                <div><strong>Cloud & Database:</strong> Firebase Auth, Firestore, Cloud Storage</div>
                <div><strong>Tools:</strong> Git, GitHub, VS Code, Android Studio, Xcode</div>
                <div className="sm:col-span-2"><strong>Concepts:</strong> REST APIs, Authentication, Responsive Design, UI/UX, Git Workflow</div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-2 border-t border-neutral-100 pt-6 dark:border-neutral-800 print:border-neutral-300 print:pt-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 print:text-neutral-500">
                Education
              </h2>
              <div className="flex justify-between items-baseline">
                <div>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white print:text-black">
                    Associate Degree in Computer Programming
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Istanbul Aydin University
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                  2023 — 2025
                </span>
              </div>
            </div>

            {/* Languages */}
            <div className="space-y-2 border-t border-neutral-100 pt-6 dark:border-neutral-800 print:border-neutral-300 print:pt-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 print:text-neutral-500">
                Languages
              </h2>
              <div className="flex flex-wrap gap-x-6 text-xs text-neutral-600 dark:text-neutral-400 print:text-neutral-800">
                <span><strong>Turkish:</strong> Native</span>
                <span><strong>English:</strong> Intermediate</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
