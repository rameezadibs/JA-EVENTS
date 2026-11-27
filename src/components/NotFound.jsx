import { useEffect } from 'react';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { navigateTo } from '../utils/navigation';
import { updateSEO, SEO_PAGES } from '../utils/seo';
import ContactFooter from './ContactFooter';

export default function NotFound() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    updateSEO(SEO_PAGES.NOT_FOUND);

    return () => {
      updateSEO(SEO_PAGES.HOME);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#1A1026] text-white selection:bg-ja-purple/30 selection:text-white flex flex-col justify-between relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-ja-purple/15 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-[#4F327C]/20 rounded-full blur-[160px] pointer-events-none" />

      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-[#1A1026]/90 backdrop-blur-xl border-b border-white/10 px-4 md:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a 
            href="/" 
            onClick={(e) => { e.preventDefault(); navigateTo('/'); }}
            className="flex items-center gap-3 group"
          >
            <img src="/logo.png" alt="JA Events Logo" className="h-10 md:h-12 w-auto object-contain" />
            <span className="font-serif text-lg font-bold text-white tracking-wide hidden sm:inline">JA Events</span>
          </a>

          <a
            href="/"
            onClick={(e) => { e.preventDefault(); navigateTo('/'); }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider uppercase transition-all border border-white/15"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </a>
        </div>
      </header>

      {/* 404 Hero Body */}
      <main className="flex-grow flex items-center justify-center px-4 py-20 relative z-10">
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ja-purple/20 border border-ja-purple/40 text-ja-purple text-xs font-bold tracking-widest uppercase mb-6">
            <AlertCircle className="w-4 h-4" />
            <span>404 Error</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-semibold mb-4 leading-tight">
            Page Not Found
          </h1>

          <p className="text-white/70 text-base sm:text-lg mb-8 leading-relaxed">
            The page you are looking for does not exist, has been removed, or the link may be outdated.
          </p>

          <a
            href="/"
            onClick={(e) => { e.preventDefault(); navigateTo('/'); }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-ja-purple hover:bg-ja-purple/90 text-white font-extrabold text-sm uppercase tracking-wider transition-all shadow-lg hover:scale-[1.02]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to JA Events Home</span>
          </a>
        </div>
      </main>

      {/* Footer */}
      <ContactFooter />
    </div>
  );
}
