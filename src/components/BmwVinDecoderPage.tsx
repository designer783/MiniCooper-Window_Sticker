import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, FileText, ChevronDown, CheckCircle2, 
  Info, ArrowRight, Shield, Eye, Star,
  Cpu, Scan, AlertCircle, Database, ChevronRight, HelpCircle,
  Car, MapPin, Wrench, ShieldCheck, DollarSign, Activity, FileCheck, Layers, QrCode
} from 'lucide-react';
import { Footer } from './Footer';

interface VwVinDecoderPageProps {
  onNavigateHome: () => void;
  onNavigateBlog?: () => void;
  onOpenSampleModal: () => void;
  onOpenVinHelpModal: () => void;
}

export default function BmwVinDecoderPage({
  onNavigateHome,
  onNavigateBlog,
  onOpenSampleModal,
  onOpenVinHelpModal
}: VwVinDecoderPageProps) {
  const [activeTab, setActiveTab] = useState<'vin' | 'plate'>('vin');
  const [vinInput, setVinInput] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const usStates = [
    { code: 'AL', name: 'Alabama' }, { code: 'AK', name: 'Alaska' }, { code: 'AZ', name: 'Arizona' },
    { code: 'AR', name: 'Arkansas' }, { code: 'CA', name: 'California' }, { code: 'CO', name: 'Colorado' },
    { code: 'CT', name: 'Connecticut' }, { code: 'DE', name: 'Delaware' }, { code: 'FL', name: 'Florida' },
    { code: 'GA', name: 'Georgia' }, { code: 'HI', name: 'Hawaii' }, { code: 'ID', name: 'Idaho' },
    { code: 'IL', name: 'Illinois' }, { code: 'IN', name: 'Indiana' }, { code: 'IA', name: 'Iowa' },
    { code: 'KS', name: 'Kansas' }, { code: 'KY', name: 'Kentucky' }, { code: 'LA', name: 'Louisiana' },
    { code: 'ME', name: 'Maine' }, { code: 'MD', name: 'Maryland' }, { code: 'MA', name: 'Massachusetts' },
    { code: 'MI', name: 'Michigan' }, { code: 'MN', name: 'Minnesota' }, { code: 'MS', name: 'Mississippi' },
    { code: 'MO', name: 'Missouri' }, { code: 'MT', name: 'Montana' }, { code: 'NE', name: 'Nebraska' },
    { code: 'NV', name: 'Nevada' }, { code: 'NH', name: 'New Hampshire' }, { code: 'NJ', name: 'New Jersey' },
    { code: 'NM', name: 'New Mexico' }, { code: 'NY', name: 'New York' }, { code: 'NC', name: 'North Carolina' },
    { code: 'ND', name: 'North Dakota' }, { code: 'OH', name: 'Ohio' }, { code: 'OK', name: 'Oklahoma' },
    { code: 'OR', name: 'Oregon' }, { code: 'PA', name: 'Pennsylvania' }, { code: 'RI', name: 'Rhode Island' },
    { code: 'SC', name: 'South Carolina' }, { code: 'SD', name: 'South Dakota' }, { code: 'TN', name: 'Tennessee' },
    { code: 'TX', name: 'Texas' }, { code: 'UT', name: 'Utah' }, { code: 'VT', name: 'Vermont' },
    { code: 'VA', name: 'Virginia' }, { code: 'WA', name: 'Washington' }, { code: 'WV', name: 'West Virginia' },
    { code: 'WI', name: 'Wisconsin' }, { code: 'WY', name: 'Wyoming' }, { code: 'DC', name: 'District of Columbia' }
  ];

  const topVwModelsGrid = [
    ["Cooper", "Cooper S", "Cooper SE", "Countryman"],
    ["Clubman", "Clubman JCW", "Convertible", "Electric"],
    ["JCW", "Paceman", "Roadster", "Coupe"],
    ["Countryman JCW", "Countryman S", "Clubman S", "Classic Mini"],
    ["Mini E", "Goodwood", "GP", "Seven"]
  ];

  const faqItems = [
    {
      q: "How do I check the specs and original MSRP of my MINI?",
      a: "You can check the complete specs and original MSRP of any MINI vehicle by entering its 17-digit VIN in our lookup engine. This recreates the original factory Monroney window sticker showing base MSRP, build option codes, exterior paint codes, interior trim, and EPA fuel economy ratings."
    },
    {
      q: "What is a MINI option code and where is the build sticker located?",
      a: "A MINI Option Code specifies every installed engine, transmission, suspension, and trim option. It is printed on the factory vehicle data sticker located in the trunk/spare wheel well and in the vehicle service booklet."
    },
    {
      q: "Can you decode classic MINI VINs?",
      a: "Yes. Our MINI archive supports classic models (including vintage Austin Minis, Morris Minis, and Rover Minis) with non-standard chassis serial numbers produced prior to the 1981 ISO standard."
    },
    {
      q: "What is the difference between a MINI build sheet and a Monroney window sticker?",
      a: "A MINI build sheet lists internal factory assembly codes, part numbers, and engineering specifications. A Monroney window sticker is the official retail disclosure document displaying original MSRP, individual package pricing, destination charges, safety ratings, and EPA mileage."
    },
    {
      q: "How do I read a MINI 17-character VIN?",
      a: "A MINI VIN is divided into three primary segments: WMI (digits 1-3, e.g., WMW = Germany/UK MINI Passenger Car), VDS (digits 4-8 encoding model, engine, body style, and safety restraint systems), Check Digit (digit 9), and VIS (digits 10-17 encoding model year, plant code, and serial number)."
    }
  ];

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vinInput.trim() && activeTab === 'vin') return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      onOpenSampleModal();
    }, 600);
  };

  return (
    <div className="pb-20">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 pt-6">
        <nav className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
          <button 
            onClick={onNavigateHome}
            className="hover:text-[var(--accent-cognac)] transition-colors cursor-pointer font-medium"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
          <span className="text-[var(--navy-primary)] font-semibold">MINI VIN Decoder & Factory Monroney Guide</span>
        </nav>
      </div>

      {/* Hero Section — Navy */}
      <section className="relative px-5 sm:px-7 lg:px-10 pt-8 pb-16 bg-[var(--navy-primary)] mt-6 rounded-none">
        <div className="max-w-4xl mx-auto relative z-10">
          
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 text-[10px] py-1.5 px-3 font-bold uppercase tracking-wider text-[var(--accent-cognac)] bg-white/[0.06] rounded-md border border-white/10">
              <span className="w-4 h-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Star className="w-2.5 h-2.5 text-[var(--accent-cognac)]" />
              </span>
              <span className="font-semibold text-[var(--bg-surface)]">4.9 / 5.0</span>
              <span className="text-white/30">|</span>
              <span className="text-white/70">Official MINI Factory Archive Decoder</span>
            </div>
          </div>

          <div className="text-center max-w-4xl mx-auto mb-10">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-4">
              MINI Specification & Build Engine
            </span>
            <h1 className="editorial-h1 text-[var(--bg-surface)] mb-5">
              Get MINI Vehicle Details <br className="hidden sm:inline" />
              <span className="italic font-normal">by Official VIN Decoder</span>
            </h1>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
              Every MINI VIN unlocks vital factory specifications, original MSRP, installed option packages, option codes, paint codes, assembly plant details, and EPA fuel economy.
            </p>
          </div>

          {/* Search Card */}
          <div id="vin-lookup-form" className="max-w-xl mx-auto mb-6">
            <div className="bg-[var(--bg-surface)] p-6 sm:p-8 rounded-xl border border-[var(--border-ivory)] shadow-lg">
              
              {/* Mode Tabs */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('vin')}
                  className={`px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'vin'
                      ? 'bg-[var(--navy-primary)] text-[var(--bg-surface)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--navy-primary)] border border-[var(--border-ivory)] bg-transparent'
                  }`}
                >
                  By VIN
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('plate')}
                  className={`px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'plate'
                      ? 'bg-[var(--navy-primary)] text-[var(--bg-surface)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--navy-primary)] border border-[var(--border-ivory)] bg-transparent'
                  }`}
                >
                  By U.S License Plate
                </button>
              </div>

              <form onSubmit={handleLookup} className="space-y-4">
                {activeTab === 'vin' ? (
                  <div className="space-y-4">
                    <div className="relative">
                      <input
                        type="text"
                        value={vinInput}
                        onChange={(e) => setVinInput(e.target.value.toUpperCase())}
                        placeholder="Enter Your VIN"
                        className="form-input-standard py-3.5 px-4 text-sm font-mono tracking-wider uppercase placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
                        maxLength={17}
                      />
                      {vinInput.length > 0 && (
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-[var(--text-secondary)]">
                          {vinInput.length}/17
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={plateNumber}
                      onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                      placeholder="Enter License Plate"
                      className="form-input-standard py-3.5 px-4 text-sm font-mono uppercase tracking-wide placeholder:font-sans placeholder:normal-case placeholder:tracking-normal"
                    />
                    <div className="relative">
                      <select
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                        className="form-input-standard py-3.5 px-4 pr-10 text-sm appearance-none cursor-pointer text-[var(--text-primary)]"
                      >
                        <option value="">Select State</option>
                        {usStates.map((st) => (
                          <option key={st.code} value={st.code}>
                            {st.name} ({st.code})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[var(--text-secondary)] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                )}

                {/* Submit CTA Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="btn-primary w-full py-4 text-xs font-semibold tracking-[0.16em] uppercase rounded-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSearching ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                        <span>Decoding VIN...</span>
                      </>
                    ) : (
                      <span>Get Window Sticker</span>
                    )}
                  </button>
                </div>

                {/* Footer Helper Links */}
                <div className="flex items-center justify-center gap-4 pt-4 border-t border-[var(--border-ivory)] text-xs font-medium text-[var(--text-secondary)]">
                  <button 
                    type="button" 
                    onClick={onOpenVinHelpModal}
                    className="hover:text-[var(--accent-cognac)] transition-colors cursor-pointer"
                  >
                    How to find MINI VIN?
                  </button>
                  <span className="text-[var(--border-ivory)]">|</span>
                  <button 
                    type="button" 
                    onClick={onOpenSampleModal}
                    className="hover:text-[var(--accent-cognac)] transition-colors cursor-pointer"
                  >
                    View Sample
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Section: What is a MINI VIN Number? — Ivory */}
      <section className="py-20 lg:py-28 bg-[var(--bg-ivory)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="bg-[var(--bg-surface)] p-8 sm:p-12 border border-[var(--border-ivory)] rounded-xl border-l-4 border-l-[var(--accent-cognac)]">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">
              MINI Factory Identity
            </span>
            <h2 className="editorial-h2 text-[var(--navy-primary)] mb-4">
              What is a MINI VIN Number?
            </h2>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-3 max-w-4xl">
              A MINI VIN is a unique 17-character vehicle identification number assigned to every MINI Cooper built worldwide. It acts as an immutable factory fingerprint, connecting the chassis directly to its production record, original MSRP, installed option codes, paint formula, and assembly plant.
            </p>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed max-w-4xl opacity-70">
              Using the VIN number, car buyers, restorers, and dealerships can verify genuine factory equipment, confirm original window sticker specifications, and check safety recall statuses.
            </p>
          </div>
        </div>
      </section>

      {/* Section: MINI VIN Breakdown & Option Code Guide — Navy */}
      <section className="py-20 lg:py-28 bg-[var(--navy-primary)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 space-y-10">
          
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">Architecture</span>
            <h2 className="editorial-h2 text-[var(--bg-surface)]">
              MINI VIN Breakdown — How to Read a MINI VIN
            </h2>
            <p className="text-white/60 text-sm sm:text-base leading-relaxed mt-2">
              Every modern MINI VIN conforms to the 17-character ISO-3779 specification, divided into three distinct segments.
            </p>
          </div>

          {/* 3 Main Segments Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="font-sans text-2xl font-bold text-[var(--accent-cognac)] opacity-80">01</div>
                <div className="text-white/50 font-mono text-[10px] font-bold uppercase tracking-widest">Segment 01</div>
              </div>
              <h3 className="text-base font-sans font-semibold text-[var(--bg-surface)] mb-2">World Manufacturer Identifier (WMI)</h3>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                The first 3 characters encode country of origin and factory division. E.g., <strong className="text-[var(--bg-surface)]">WMW</strong> = Germany/UK MINI Passenger Car.
              </p>
            </div>

            <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="font-sans text-2xl font-bold text-[var(--accent-cognac)] opacity-80">02</div>
                <div className="text-white/50 font-mono text-[10px] font-bold uppercase tracking-widest">Segment 02</div>
              </div>
              <h3 className="text-base font-sans font-semibold text-[var(--bg-surface)] mb-2">Vehicle Descriptor Section (VDS)</h3>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                Characters 4 through 8 specify model series (Cooper, Countryman, Clubman), body style, engine displacement (e.g. 1.5L Turbo, 2.0L Turbo, EV motor), and active safety restraint systems.
              </p>
            </div>

            <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="font-sans text-2xl font-bold text-[var(--accent-cognac)] opacity-80">03</div>
                <div className="text-white/50 font-mono text-[10px] font-bold uppercase tracking-widest">Segment 03</div>
              </div>
              <h3 className="text-base font-sans font-semibold text-[var(--bg-surface)] mb-2">Vehicle Identifier Section (VIS)</h3>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                Characters 10 through 17 encode the exact model year (10th character), MINI assembly plant code (11th), and the unique production chassis serial number (12th–17th).
              </p>
            </div>
          </div>

          {/* PR Code & Factory Sticker Guide */}
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-8 sm:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[10px] py-1.5 px-3 font-bold uppercase tracking-wider text-[var(--accent-cognac)] bg-white/[0.06] rounded-md border border-white/10">
                  <QrCode className="w-4 h-4 text-[var(--accent-cognac)]" /> MINI Option Code Guide
                </div>
                <h3 className="editorial-h3 text-[var(--bg-surface)]">
                  Locating Your MINI Option Codes
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  MINI utilizes specific option codes to designate every factory-installed feature, suspension package, wheel spec, and interior trim option.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                  <div className="bg-white/[0.04] p-4 rounded-lg border border-white/[0.08]">
                    <strong className="text-[var(--bg-surface)] block mb-1 font-sans text-sm">Trunk / Spare Wheel Well:</strong>
                    <span className="text-white/60">Check the white paper build label adhered to the trunk floor near the spare tire compartment.</span>
                  </div>
                  <div className="bg-white/[0.04] p-4 rounded-lg border border-white/[0.08]">
                    <strong className="text-[var(--bg-surface)] block mb-1 font-sans text-sm">Owner's Service Booklet:</strong>
                    <span className="text-white/60">A duplicate vehicle data sticker is affixed to the inside front cover of the original warranty book.</span>
                  </div>
                </div>
              </div>
              <div className="shrink-0">
                <button
                  onClick={onOpenSampleModal}
                  className="btn-primary text-sm py-3.5 px-7 flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" /> View Sample Sticker
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Section: Where is the VIN Located? — Ivory */}
      <section className="py-20 lg:py-28 bg-[var(--bg-ivory)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">Verification</span>
          <h2 className="editorial-h2 text-[var(--navy-primary)] mb-3">
            Where is the VIN Located on MINI Vehicles?
          </h2>
          <p className="editorial-body mb-10">
            MINI places the 17-character VIN plate and secondary identifiers in standard factory positions:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Driver's side dashboard corner (visible through the lower windshield glass)",
              "Driver's side B-pillar safety certification label and tire pressure placard",
              "Front engine compartment bulkhead or strut tower stamping",
              "Trunk floor spare wheel well build sticker (Option codes)",
              "Vehicle title, registration documents, and insurance identification card",
              "Original dealer Monroney window sticker or factory build sheet"
            ].map((loc, idx) => (
              <div key={idx} className="flex items-center gap-4 p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-ivory)] text-sm text-[var(--navy-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-cognac)] shrink-0" />
                <span>{loc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Top MINI Models Grid — Cream */}
      <section className="py-20 lg:py-28 bg-[var(--bg-cream)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 space-y-8">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">Coverage</span>
            <h2 className="editorial-h2 text-[var(--navy-primary)]">
              Supported MINI Models for Monroney Lookup
            </h2>
            <p className="editorial-body mt-2">
              Reconstruct factory window stickers across all modern and classic MINI models:
            </p>
          </div>

          <div className="overflow-x-auto bg-[var(--bg-surface)] rounded-xl border border-[var(--border-ivory)] p-2">
            <table className="w-full text-center text-xs sm:text-sm">
              <tbody className="divide-y divide-[var(--border-ivory)]">
                {topVwModelsGrid.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[var(--bg-ivory)] transition-colors">
                    {row.map((mod, cIdx) => (
                      <td key={cIdx} className="p-4 text-[var(--navy-primary)] font-medium">
                        {mod}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section: Frequently Asked Questions — Ivory */}
      <section id="faq" className="py-20 lg:py-28 bg-[var(--bg-ivory)]">
        <div className="max-w-4xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="mb-14 text-center">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">
              Knowledge Base
            </span>
            <h2 className="editorial-h2 text-[var(--navy-primary)]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[var(--border-ivory)]">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx} 
                  className="py-6"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left flex items-center justify-between gap-4 cursor-pointer py-1"
                  >
                    <h3 className="font-sans font-semibold text-base sm:text-lg text-[var(--navy-primary)]">
                      {faq.q}
                    </h3>
                    <ChevronDown className={`w-4 h-4 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[var(--accent-cognac)]' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="pt-4 text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateHome={onNavigateHome}
        onNavigateDecoder={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onNavigateBlog={onNavigateBlog}
        onOpenSampleModal={onOpenSampleModal}
      />

    </div>
  );
}
