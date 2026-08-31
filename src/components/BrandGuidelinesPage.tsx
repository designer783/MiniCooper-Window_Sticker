import React, { useState } from 'react';
import { 
  Palette, Type, Layout, Square, Layers, ShieldCheck, Check, Copy, Sparkles, 
  ArrowLeft, Search, CheckCircle2, AlertCircle, Info, ChevronRight, Scan, 
  ExternalLink, Sliders, Hash, Lock, RefreshCw, Send, HelpCircle, Star, Zap,
  ArrowRight, ArrowUpRight
} from 'lucide-react';

interface BrandGuidelinesPageProps {
  onNavigateHome: () => void;
}

export const BrandGuidelinesPage: React.FC<BrandGuidelinesPageProps> = ({ onNavigateHome }) => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(text);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const brandColors = [
    { name: 'Warm Ivory', hex: '#F7F1E7', rgb: 'rgb(247, 241, 231)', role: 'Primary page background, expansive canvas for main sections' },
    { name: 'Warm Cream', hex: '#EFE6D6', rgb: 'rgb(239, 230, 214)', role: 'Secondary page background for alternating sections' },
    { name: 'Light Surface', hex: '#FFFDF8', rgb: 'rgb(255, 253, 248)', role: 'Standard content card surfaces, forms, interactive elements' },
    { name: 'Deep Navy', hex: '#182B3A', rgb: 'rgb(24, 43, 58)', role: 'Primary headings, dark sections, heavy contrast background' },
    { name: 'Dark Navy', hex: '#101C27', rgb: 'rgb(16, 28, 39)', role: 'Deepest shadows, footer background, highest contrast' },
    { name: 'Cognac Accent', hex: '#B56B3A', rgb: 'rgb(181, 107, 58)', role: 'Primary interactive accent, buttons, verified tags, borders' },
    { name: 'Text Primary', hex: '#17232D', rgb: 'rgb(23, 35, 45)', role: 'Standard paragraph body text, core reading material' },
    { name: 'Text Secondary', hex: '#667078', rgb: 'rgb(102, 112, 120)', role: 'Labels, captions, technical descriptions, placeholders' }
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-ivory)] text-[var(--text-primary)] font-sans pb-24 animate-fadeIn">
      
      {/* Top Sticky Bar */}
      <div className="sticky top-0 z-40 bg-[var(--bg-surface)]/80 backdrop-blur-xl border-b border-[var(--border-ivory)] shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 h-[60px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-ivory)] hover:bg-[var(--bg-cream)] hover:text-[var(--navy-primary)] transition-colors text-xs font-semibold text-[var(--text-secondary)]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to App</span>
            </button>
            <div className="h-4 w-px bg-[var(--border-ivory)] hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-sm bg-[var(--navy-primary)] text-[var(--bg-surface)] flex items-center justify-center">
                <Palette className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--navy-primary)] tracking-tight leading-none">
                  Brand Guidelines & UI System
                </div>
                <div className="text-[10px] font-mono text-[var(--text-secondary)] mt-0.5">
                  MINI WINDOW STICKER UI SYSTEM v2.0
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Page Content Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 pt-10 space-y-16">

        {/* SECTION 1: SYSTEM OVERVIEW & FOUNDATIONS */}
        <section id="overview" className="space-y-6">
          <div className="surface-card p-8 sm:p-12 relative overflow-hidden bg-[var(--bg-cream)] border border-[var(--border-ivory)] rounded-xl">
            <div className="inline-flex items-center gap-2 text-[10px] py-1.5 px-3 font-bold uppercase tracking-wider text-[var(--accent-cognac)] bg-white/50 rounded-sm border border-[var(--border-ivory)] mb-4">
              <span className="w-4 h-4 rounded-sm bg-[var(--navy-primary)] flex items-center justify-center shrink-0">
                <Zap className="w-2.5 h-2.5 text-[var(--accent-cognac)] fill-[var(--accent-cognac)]" />
              </span>
              <span>Design Architecture & Visual Hierarchy</span>
            </div>
            
            <h1 className="editorial-h1 text-[var(--navy-primary)] mb-4">
              MINI Editorial UI Design System
            </h1>
            
            <p className="editorial-body text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
              This design system establishes the visual hierarchy, color palette, typography scale, spacing tokens, and component library derived directly from a premium, heritage-focused automotive editorial aesthetic.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-ivory)]">
                <div className="text-[var(--text-secondary)] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Atmospheric Canvas</div>
                <div className="text-[var(--navy-primary)] font-semibold text-base mb-1">Ivory & Cream</div>
                <div className="text-[var(--text-secondary)] text-xs leading-relaxed">Clean, warm background surfaces alternating between `#F7F1E7` and `#EFE6D6`.</div>
              </div>

              <div className="p-5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-ivory)]">
                <div className="text-[var(--text-secondary)] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">High Contrast</div>
                <div className="text-[var(--navy-primary)] font-semibold text-base mb-1">Deep Navy</div>
                <div className="text-[var(--text-secondary)] text-xs leading-relaxed">Dark, structural sections utilizing `#182B3A` for headers and dramatic contrast.</div>
              </div>

              <div className="p-5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-ivory)]">
                <div className="text-[var(--text-secondary)] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Interactive Element</div>
                <div className="text-[var(--navy-primary)] font-semibold text-base mb-1">Restrained Cognac</div>
                <div className="text-[var(--text-secondary)] text-xs leading-relaxed">Sparingly applied `#B56B3A` for primary CTAs, links, and verification badges.</div>
              </div>

              <div className="p-5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-ivory)]">
                <div className="text-[var(--text-secondary)] font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Structure</div>
                <div className="text-[var(--navy-primary)] font-semibold text-base mb-1">Minimal Borders</div>
                <div className="text-[var(--text-secondary)] text-xs leading-relaxed">Flat, bordered layers with minimal shadows and simple radius (2px-8px).</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: COLOR PALETTE TOKENS */}
        <section id="colors" className="space-y-6">
          <div className="flex items-end justify-between border-b border-[var(--border-ivory)] pb-4">
            <div>
              <h2 className="editorial-h2 text-[var(--navy-primary)] flex items-center gap-2">
                <Palette className="w-5 h-5 text-[var(--accent-cognac)]" /> Color Palette
              </h2>
              <p className="text-[var(--text-secondary)] text-sm mt-1">Official color variables utilized across the interface via Tailwind configuration.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandColors.map((color, idx) => (
              <div key={idx} className="surface-card border border-[var(--border-ivory)] rounded-lg overflow-hidden group">
                <div 
                  className="h-28 w-full relative"
                  style={{ backgroundColor: color.hex }}
                >
                  <button
                    onClick={() => copyToClipboard(color.hex)}
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/10 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 backdrop-blur-[2px]"
                  >
                    <span className="bg-white text-[var(--navy-primary)] text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      {copiedColor === color.hex ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedColor === color.hex ? 'Copied!' : 'Copy Hex'}
                    </span>
                  </button>
                </div>
                <div className="p-4 bg-[var(--bg-surface)]">
                  <div className="text-[var(--navy-primary)] font-bold text-sm mb-1">{color.name}</div>
                  <div className="flex items-center justify-between text-xs font-mono mb-3">
                    <span className="text-[var(--text-primary)] font-semibold">{color.hex}</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-ivory)] pt-3">
                    {color.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: TYPOGRAPHY HIERARCHY */}
        <section id="typography" className="space-y-6">
          <div className="flex items-end justify-between border-b border-[var(--border-ivory)] pb-4">
            <div>
              <h2 className="editorial-h2 text-[var(--navy-primary)] flex items-center gap-2">
                <Type className="w-5 h-5 text-[var(--accent-cognac)]" /> Typography Hierarchy
              </h2>
              <p className="text-[var(--text-secondary)] text-sm mt-1">CSS classes used to generate consistent text sizing and weights.</p>
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border-ivory)] rounded-xl overflow-hidden divide-y divide-[var(--border-ivory)]">
            <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-6 md:items-center justify-between">
              <div className="space-y-1 md:w-1/3">
                <div className="inline-block bg-[var(--bg-cream)] text-[var(--navy-primary)] text-[10px] font-mono font-bold px-2 py-1 rounded-sm border border-[var(--border-ivory)] mb-2">.editorial-h1</div>
                <div className="text-sm text-[var(--text-secondary)]">Primary page titles. High impact, tight tracking.</div>
              </div>
              <div className="md:w-2/3 border-l-0 md:border-l border-[var(--border-ivory)] md:pl-8">
                <div className="editorial-h1 text-[var(--navy-primary)]">MINI Window Sticker</div>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-6 md:items-center justify-between">
              <div className="space-y-1 md:w-1/3">
                <div className="inline-block bg-[var(--bg-cream)] text-[var(--navy-primary)] text-[10px] font-mono font-bold px-2 py-1 rounded-sm border border-[var(--border-ivory)] mb-2">.editorial-h2</div>
                <div className="text-sm text-[var(--text-secondary)]">Section headers. Structured, highly readable.</div>
              </div>
              <div className="md:w-2/3 border-l-0 md:border-l border-[var(--border-ivory)] md:pl-8">
                <div className="editorial-h2 text-[var(--navy-primary)]">Authentic Factory Details</div>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-6 md:items-center justify-between">
              <div className="space-y-1 md:w-1/3">
                <div className="inline-block bg-[var(--bg-cream)] text-[var(--navy-primary)] text-[10px] font-mono font-bold px-2 py-1 rounded-sm border border-[var(--border-ivory)] mb-2">.editorial-h3</div>
                <div className="text-sm text-[var(--text-secondary)]">Card titles, secondary section headers.</div>
              </div>
              <div className="md:w-2/3 border-l-0 md:border-l border-[var(--border-ivory)] md:pl-8">
                <div className="editorial-h3 text-[var(--navy-primary)]">Option Codes & Packages</div>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-6 md:items-center justify-between">
              <div className="space-y-1 md:w-1/3">
                <div className="inline-block bg-[var(--bg-cream)] text-[var(--navy-primary)] text-[10px] font-mono font-bold px-2 py-1 rounded-sm border border-[var(--border-ivory)] mb-2">.editorial-body</div>
                <div className="text-sm text-[var(--text-secondary)]">Standard readable paragraph format. 16px/17px.</div>
              </div>
              <div className="md:w-2/3 border-l-0 md:border-l border-[var(--border-ivory)] md:pl-8">
                <p className="editorial-body">This is a standard body paragraph representing the high legibility of the editorial aesthetic. The text color is subdued (Text Secondary) and line-height is relaxed for comfortable reading.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: BUTTON SYSTEM */}
        <section id="buttons" className="space-y-6">
          <div className="flex items-end justify-between border-b border-[var(--border-ivory)] pb-4">
            <div>
              <h2 className="editorial-h2 text-[var(--navy-primary)] flex items-center gap-2">
                <Square className="w-5 h-5 text-[var(--accent-cognac)]" /> Button & Component System
              </h2>
              <p className="text-[var(--text-secondary)] text-sm mt-1">Interactive state examples utilizing global CSS classes.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[var(--bg-surface)] p-8 rounded-xl border border-[var(--border-ivory)] space-y-8">
              <div>
                <div className="text-sm font-semibold text-[var(--navy-primary)] mb-1">Primary Action (.btn-primary)</div>
                <div className="text-[11px] text-[var(--text-secondary)] mb-4">High emphasis buttons utilizing the Cognac accent. Used for main CTA.</div>
                <div className="flex gap-4 items-center">
                  <button className="btn-primary">Decode VIN</button>
                  <button className="btn-primary opacity-50 cursor-not-allowed">Disabled</button>
                </div>
              </div>
              
              <div>
                <div className="text-sm font-semibold text-[var(--navy-primary)] mb-1">Navy Action (.btn-navy)</div>
                <div className="text-[11px] text-[var(--text-secondary)] mb-4">Secondary emphasis for standard actions.</div>
                <div className="flex gap-4 items-center">
                  <button className="btn-navy">View Sample</button>
                </div>
              </div>
            </div>

            <div className="bg-[var(--navy-primary)] p-8 rounded-xl border border-[var(--navy-dark)] space-y-8">
              <div>
                <div className="text-sm font-semibold text-[var(--bg-surface)] mb-1">On Dark Background (.btn-outline)</div>
                <div className="text-[11px] text-[var(--bg-ivory)] opacity-60 mb-4">Inverted styles for use on Deep Navy surfaces.</div>
                <div className="flex flex-wrap gap-4 items-center">
                  <button className="btn-primary">Get Sticker</button>
                  <button className="px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer bg-[var(--bg-surface)] text-[var(--navy-primary)] border border-transparent hover:bg-[var(--bg-cream)] shadow-sm">White Tab</button>
                  <button className="px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer bg-transparent text-white border border-white/20 hover:bg-white/10 shadow-sm">Outline Tab</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
