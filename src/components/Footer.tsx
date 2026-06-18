import { Scale } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-gray-400 border-t border-navy-900 text-xs py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Left: T&C / Privacy links */}
          <div className="flex flex-wrap items-center gap-6 justify-center sm:justify-start font-sans text-gray-400">
            <a 
              href="#contact" 
              className="hover:text-gold-300 transition-colors tracking-wide font-medium"
            >
              Terms & Support
            </a>
            <span className="text-gray-700 hidden sm:inline">|</span>
            <a 
              href="#contact" 
              className="hover:text-gold-300 transition-colors tracking-wide font-medium"
            >
              Privacy Policy
            </a>
          </div>

          {/* Right: Copyright and platform attribution */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-right text-[11px] text-gray-500 font-sans">
            <span>© {currentYear} Suddy's Law Associates. All rights reserved.</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              Designed by 
              <span className="text-gold-400 font-semibold font-serif italic text-xs">ANS Studio</span>
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
