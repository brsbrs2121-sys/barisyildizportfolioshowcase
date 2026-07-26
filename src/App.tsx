import React, { useState, useEffect } from "react";
import { 
  Sun, 
  Moon, 
  ArrowUpRight, 
  Mail, 
  FileText, 
  Menu, 
  X, 
  ExternalLink,
  Smartphone,
  Check,
  Copy
} from "lucide-react";
import { motion, AnimatePresence, Variants } from "motion/react";
import { Helmet } from "react-helmet-async";
import { PROJECTS, SKILLS, CONTACT } from "./data";
import ResumeModal from "./components/ResumeModal";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } 
  },
};

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const savedTheme = localStorage.getItem("theme");
        const systemPrefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        return savedTheme === "dark" || (!savedTheme && systemPrefersDark);
      } catch (e) {
        console.warn("localStorage or matchMedia is not supported/accessible in this browser:", e);
        return true; // Safe fallback default to dark mode
      }
    }
    return false;
  });
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Synchronize document classes with state
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

 /*
 
 550 lines of codes
 
 */

            <motion.p 
              variants={itemVariants}
              className="font-display text-lg text-neutral-600 dark:text-neutral-400"
            >
              "I'm always interested in discussing new opportunities and meaningful products."
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-2"
            >
              {/* Custom Action Email Trigger */}
              <motion.button
                onClick={handleEmailAction}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.975 }}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-neutral-900 px-6 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white relative overflow-hidden cursor-pointer"
                id="btn-contact-email"
              >
                <Mail className="h-4 w-4" />
                <span>Email Baris</span>
                {emailCopied && (
                  <span className="absolute inset-0 bg-[#2563EB] text-white flex items-center justify-center gap-1.5 text-xs font-semibold animate-fade-in">
                    <Check className="h-4 w-4" />
                    Copied Address
                  </span>
                )}
              </motion.button>

              <motion.a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.975 }}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                id="btn-contact-linkedin"
              >
                <Linkedin className="h-4 w-4 text-neutral-500" />
                <span>LinkedIn</span>
              </motion.a>

              <motion.a
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.975 }}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                id="btn-contact-github"
              >
                <Github className="h-4 w-4 text-neutral-500" />
                <span>GitHub</span>
              </motion.a>
            </motion.div>

            {emailCopied && (
              <p className="font-mono text-[11px] text-[#2563EB] animate-pulse">
                * Email address copied to clipboard. Opening mail client...
              </p>
            )}
          </motion.div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-100 bg-neutral-50/50 pt-12 pb-[calc(3rem+env(safe-area-inset-bottom,0px))] dark:border-neutral-900/60 dark:bg-neutral-950/20">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:px-8 sm:flex-row">
          <span className="font-display text-sm font-medium text-neutral-800 dark:text-white">
            Baris Yildiz
          </span>
          <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
            © 2026 · Built with precision
          </span>
        </div>
      </footer>

      {/* Interactive Resume View Modal Overlay */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal 
            isOpen={isResumeOpen} 
            onClose={() => setIsResumeOpen(false)} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}
