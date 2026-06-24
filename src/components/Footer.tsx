import { Terminal, Heart, ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from './icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Terminal className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">
                dev<span className="text-primary-light">.portfolio</span>
              </span>
            </a>
            <p className="text-sm text-slate-500">
              © {currentYear} Alex Chen. All rights reserved.
            </p>
          </div>

          {/* Built with */}
          <div className="text-center">
            <p className="text-sm text-slate-500 flex items-center justify-center gap-1">
              Built with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> using
            </p>
            <p className="text-sm text-slate-400 font-mono mt-1">
              React + Vite + Tailwind
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Deployed on GitHub Pages
            </p>
          </div>

          {/* Social & Back to Top */}
          <div className="flex items-center justify-center md:justify-end gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/5 text-slate-500 hover:text-white hover:bg-white/10 transition-all"
              aria-label="GitHub"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/5 text-slate-500 hover:text-white hover:bg-white/10 transition-all"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/5 text-slate-500 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Twitter"
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
            <div className="w-px h-6 bg-white/10 mx-1" />
            <a
              href="#home"
              className="p-2.5 rounded-lg bg-white/5 text-slate-500 hover:text-primary-light hover:bg-primary/10 transition-all"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
