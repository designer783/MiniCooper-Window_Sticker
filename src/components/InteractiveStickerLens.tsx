import React, { useState } from 'react';
import { Eye, FileText, CheckCircle2, ShieldCheck, Zap, Download, Layers } from 'lucide-react';

interface InteractiveStickerLensProps {
  onOpenSampleModal: () => void;
}

export const InteractiveStickerLens: React.FC<InteractiveStickerLensProps> = ({ onOpenSampleModal }) => {
  const [viewMode, setViewMode] = useState<'sticker' | 'specs'>('sticker');

  return (
    <div className="ref-card p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between h-full bg-[#FAFAF8]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E8E6E3]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-[#F0EFED] flex items-center justify-center font-serif text-sm font-bold">
            M
          </div>
          <div>
            <span className="text-xs font-serif font-semibold text-[#1A1A1A] block">MINI Cooper Monroney Specification</span>
            <span className="text-[11px] text-[#7A7A7A] font-mono">2023 MINI Cooper S · WMWXM7C03P2R12345</span>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="inline-flex bg-[#E8E6E3] p-1 rounded-full border border-[#E8E6E3]">
          <button
            type="button"
            onClick={() => setViewMode('sticker')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              viewMode === 'sticker'
                ? 'bg-[#1A1A1A] text-[#F0EFED] shadow-xs'
                : 'text-[#7A7A7A] hover:text-[#1A1A1A]'
            }`}
          >
            Factory Sticker
          </button>
          <button
            type="button"
            onClick={() => setViewMode('specs')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              viewMode === 'specs'
                ? 'bg-[#1A1A1A] text-[#F0EFED] shadow-xs'
                : 'text-[#7A7A7A] hover:text-[#1A1A1A]'
            }`}
          >
            Factory Options
          </button>
        </div>
      </div>

      {viewMode === 'sticker' ? (
        <div 
          onClick={onOpenSampleModal}
          className="bg-[#F0EFED] rounded-2xl p-3 sm:p-4 border border-[#E8E6E3] cursor-pointer hover:border-[#C8102E] transition-all relative group/inner overflow-hidden flex items-center justify-center min-h-[320px]"
        >
          <div className="absolute inset-0 bg-[#1A1A1A]/60 backdrop-blur-[2px] opacity-0 group-hover/inner:opacity-100 transition-all duration-200 rounded-2xl flex flex-col items-center justify-center gap-2 z-10">
            <span className="btn-primary text-xs py-2.5 px-5 gap-2 !bg-[#C8102E] !border-[#C8102E]">
              <Eye className="w-3.5 h-3.5" /> View HD MINI Cooper Sticker
            </span>
            <span className="text-[11px] text-white/90 font-serif">Click to enlarge 1:1 Factory Monroney Archive</span>
          </div>
          <img 
            src="/mini-window-sticker-sample.png" 
            alt="Authentic MINI Cooper Factory Monroney Window Sticker Preview"
            className="w-full h-auto max-h-[340px] rounded-xl object-contain border border-[#E8E6E3]"
          />
        </div>
      ) : (
        <div className="bg-[#F0EFED] rounded-2xl p-5 border border-[#E8E6E3] space-y-3.5 min-h-[320px] font-sans">
          <div className="flex justify-between items-center pb-2 border-b border-[#E8E6E3]">
            <span className="text-xs font-serif font-semibold text-[#1A1A1A] uppercase tracking-wider">MINI Factory Options</span>
            <span className="text-[10px] font-mono bg-[#E8E6E3] text-[#1A1A1A] px-2.5 py-0.5 rounded-full font-bold">100% MINI OEM MATCH</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-[#FAFAF8] p-3 rounded-xl border border-[#E8E6E3]">
              <span className="text-[#7A7A7A] block text-[10px] uppercase font-mono">Base MSRP</span>
              <span className="font-serif-luxury font-medium text-[#1A1A1A] text-base">$30,750.00</span>
            </div>
            <div className="bg-[#FAFAF8] p-3 rounded-xl border border-[#E8E6E3]">
              <span className="text-[#7A7A7A] block text-[10px] uppercase font-mono">Total Vehicle Price</span>
              <span className="font-serif-luxury font-medium text-[#1A1A1A] text-base">$34,145.00</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center p-2.5 bg-[#FAFAF8] rounded-xl border border-[#E8E6E3]">
              <div>
                <span className="font-medium text-[#1A1A1A] block">Chili Package</span>
                <span className="text-[10px] text-[#7A7A7A] font-mono">Sport seats, Bluetooth, rear camera</span>
              </div>
              <span className="font-mono text-[#1A1A1A] font-semibold">+$2,000.00</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-[#FAFAF8] rounded-xl border border-[#E8E6E3]">
              <div>
                <span className="font-medium text-[#1A1A1A] block">Panoramic Moonroof</span>
                <span className="text-[10px] text-[#7A7A7A] font-mono">Tilt/slide glass moonroof system</span>
              </div>
              <span className="font-mono text-[#1A1A1A] font-semibold">+$1,100.00</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-[#FAFAF8] rounded-xl border border-[#E8E6E3]">
              <div>
                <span className="font-medium text-[#1A1A1A] block">Pepper White Pearl Metallic</span>
                <span className="text-[10px] text-[#7A7A7A] font-mono">Factory exterior paint code A62</span>
              </div>
              <span className="font-mono text-[#1A1A1A] font-semibold">+$295.00</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info Strip */}
      <div className="mt-4 pt-3 border-t border-[#E8E6E3] flex items-center justify-between text-xs text-[#7A7A7A]">
        <span className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C8102E]" />
          MINI International Factory Production Records
        </span>
        <button 
          onClick={onOpenSampleModal}
          className="text-[#1A1A1A] hover:text-[#C8102E] font-semibold text-xs cursor-pointer transition-colors"
        >
          Enlarge Monroney PDF →
        </button>
      </div>
    </div>
  );
};
