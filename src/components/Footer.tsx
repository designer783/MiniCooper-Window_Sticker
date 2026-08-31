import React from 'react';
import { Compass, Shield, Database, Lock, FileText, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigateHome?: () => void;
  onNavigateDecoder?: () => void;
  onNavigateBlog?: () => void;
  onOpenSampleModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateDecoder,
  onNavigateBlog,
  onOpenSampleModal,
}) => {
  const handleHome = () => {
    if (onNavigateHome) {
      onNavigateHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDecoder = () => {
    if (onNavigateDecoder) {
      onNavigateDecoder();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBlog = () => {
    if (onNavigateBlog) {
      onNavigateBlog();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[var(--navy-dark)] text-white/60 text-xs font-sans pt-20 pb-14 border-t border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
        
        {/* Brand Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-12 mb-12 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-[var(--bg-surface)] text-[var(--navy-primary)] flex items-center justify-center font-serif text-sm font-bold shadow-sm">
                <span>M</span>
              </div>
              <span className="font-serif-display text-lg tracking-[0.18em] text-[var(--bg-surface)] font-semibold">
                MINI WINDOW STICKER
              </span>
            </div>
            <p className="text-white/60 text-xs max-w-md font-sans leading-relaxed">
              The official factory Monroney label and build record archive for all MINI Cooper models, from classic Minis to the latest Electric and JCW performance editions.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleHome} 
              className="btn-primary text-xs py-2.5 px-6"
            >
              Lookup Window Sticker
            </button>
            {onOpenSampleModal && (
              <button 
                onClick={onOpenSampleModal}
                className="btn-outline text-xs py-2.5 px-6 !bg-transparent !text-[var(--bg-surface)] !border-white/10 hover:!border-[var(--accent-cognac)]"
              >
                View Sample
              </button>
            )}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Column 1: MINI VIN Tools */}
          <div>
            <h4 className="font-serif text-[var(--bg-surface)] mb-5 tracking-[0.14em] uppercase text-xs font-semibold flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 text-[var(--accent-cognac)]" /> MINI VIN Tools
            </h4>
            <ul className="space-y-3 text-white/60">
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  MINI Window Sticker Lookup
                </button>
              </li>
              <li>
                <button 
                  onClick={handleDecoder}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  MINI VIN Decoder
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  MINI Cooper Build Sheet by VIN
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Options By VIN Number
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  MINI Cooper Specs by VIN
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Verification & Checks */}
          <div>
            <h4 className="font-serif text-[var(--bg-surface)] mb-5 tracking-[0.14em] uppercase text-xs font-semibold flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-[var(--accent-cognac)]" /> Verification & Specs
            </h4>
            <ul className="space-y-3 text-white/60">
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  MINI Warranty Check by VIN
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Original MSRP by VIN
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Check MINI Paint Code by VIN
                </button>
              </li>
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  MINI Recall Check by VIN
                </button>
              </li>
              {onOpenSampleModal && (
                <li>
                  <button 
                    onClick={onOpenSampleModal}
                    className="hover:text-[var(--accent-cognac)] transition-colors text-left cursor-pointer flex items-center gap-1.5 text-[var(--bg-surface)] font-semibold"
                  >
                    <FileText className="w-3 h-3 text-[var(--accent-cognac)]" /> View Sample Sticker
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-serif text-[var(--bg-surface)] mb-5 tracking-[0.14em] uppercase text-xs font-semibold flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[var(--accent-cognac)]" /> Company
            </h4>
            <ul className="space-y-3 text-white/60">
              <li>
                <button 
                  onClick={handleHome}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("Support Team: support@minicooperwindowsticker.com (Available 24/7)")}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("100% Satisfaction Guarantee: If your window sticker record is unavailable or incomplete, refunds are processed instantly within 24 hours.")}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Request a Refund
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("Privacy Policy: All VIN lookups and customer data are secured via 256-bit SSL encryption.")}
                  className="hover:text-[var(--bg-surface)] hover:translate-x-0.5 transition-all text-left cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Supported Models */}
          <div>
            <h4 className="font-serif text-[var(--bg-surface)] mb-5 tracking-[0.14em] uppercase text-xs font-semibold flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-[var(--accent-cognac)]" /> Supported Models
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {['Cooper', 'Cooper S', 'Countryman', 'Clubman', 'Convertible', 'JCW', 'Cooper SE', 'Paceman', 'Classic Mini'].map((m) => (
                <button
                  key={m}
                  onClick={handleHome}
                  className="px-2.5 py-1 bg-white/10 border border-[#3D3D3D] rounded-full text-white/60 hover:text-[var(--bg-surface)] hover:border-[var(--accent-cognac)] transition-colors"
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="mt-5">
              <button 
                onClick={handleBlog}
                className="hover:text-[var(--accent-cognac)] transition-colors text-left cursor-pointer font-semibold text-[var(--bg-surface)] flex items-center gap-1.5 text-xs"
              >
                MINI Monroney Guide & Articles <ArrowRight className="w-3 h-3 text-[var(--accent-cognac)]" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom Legal bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-white/60 gap-3 font-mono text-[11px]">
          <p>© 2026 minicooperwindowsticker.com. All rights reserved.</p>
          <p className="uppercase tracking-[0.16em] text-[10px] text-white/60 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cognac)]" />
            Official MINI Cooper Factory Monroney Archive
          </p>
        </div>
      </div>
    </footer>
  );
};
