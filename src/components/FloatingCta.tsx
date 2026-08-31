import React from 'react';
import { Palette, Layers, ArrowLeft } from 'lucide-react';

interface FloatingCtaProps {
  currentPage?: 'home' | 'decoder' | 'blog' | 'brand-guidelines';
  onNavigateHome?: () => void;
  onNavigateBrandGuidelines?: () => void;
}

export const FloatingCta: React.FC<FloatingCtaProps> = ({ 
  currentPage, 
  onNavigateHome,
  onNavigateBrandGuidelines 
}) => {
  const isBrandPage = currentPage === 'brand-guidelines';

  const handleClick = () => {
    if (isBrandPage) {
      if (onNavigateHome) onNavigateHome();
    } else {
      if (onNavigateBrandGuidelines) onNavigateBrandGuidelines();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isBrandPage ? "Back to Home Page" : "View UI Brand Guidelines Page"}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[var(--navy-primary)] text-white px-5 py-3.5 rounded-full shadow-2xl hover:bg-[var(--navy-dark)] hover:-translate-y-1 transition-all border border-white/10 group cursor-pointer"
    >
      <span className="flex items-center justify-center">
        {isBrandPage ? (
          <ArrowLeft className="w-4 h-4 text-[var(--accent-cognac)]" />
        ) : (
          <Palette className="w-4 h-4 text-[var(--accent-cognac)]" />
        )}
      </span>
      <span className="font-bold text-[11px] tracking-wider uppercase">
        {isBrandPage ? "Back to Home" : "UI Brand System"}
      </span>
      {!isBrandPage && (
        <Layers className="w-3.5 h-3.5 text-white/50 group-hover:text-white/80 group-hover:scale-110 transition-all" />
      )}
    </button>
  );
};
