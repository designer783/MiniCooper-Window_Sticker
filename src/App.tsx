import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, FileText, ChevronDown, CheckCircle2, XCircle, 
  Download, Printer, Info, Menu, X, ArrowRight, Shield, ShieldCheck,
  Eye, Star, Layers, Activity, Lock, Cpu, Scan, CheckSquare,
  Sparkles, Compass, AlertCircle, Database, BookOpen, Factory,
  Zap, HelpCircle, ChevronLeft, ChevronRight, Phone, Mail, Check,
  Car, Award, Clock, ArrowUpRight
} from 'lucide-react';
import BmwVinDecoderPage from './components/BmwVinDecoderPage';
import BlogPage from './components/BlogPage';
import { BrandGuidelinesPage } from './components/BrandGuidelinesPage';
import { Footer } from './components/Footer';
import { FloatingCta } from './components/FloatingCta';
import { InteractiveStickerLens } from './components/InteractiveStickerLens';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'decoder' | 'blog' | 'brand-guidelines'>('home');
  const [activeTab, setActiveTab] = useState<'vin' | 'plate' | 'year'>('vin');
  const [searchValue, setSearchValue] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMake, setSelectedMake] = useState('MINI');
  const [selectedModel, setSelectedModel] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [lookupResult, setLookupResult] = useState<any>(null);
  const [showSampleModal, setShowSampleModal] = useState(false);
  const [showVinHelpModal, setShowVinHelpModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeModelIndex, setActiveModelIndex] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#vin-decoder') {
        setCurrentPage('decoder');
      } else if (hash === '#blog') {
        setCurrentPage('blog');
      } else if (hash === '#brand-guidelines' || hash === '#brand-system') {
        setCurrentPage('brand-guidelines');
      } else if (hash === '#home' || hash === '' || hash === '#hero') {
        setCurrentPage('home');
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: 'home' | 'decoder' | 'blog' | 'brand-guidelines') => {
    setCurrentPage(page);
    if (page === 'decoder') {
      window.location.hash = 'vin-decoder';
    } else if (page === 'blog') {
      window.location.hash = 'blog';
    } else if (page === 'brand-guidelines') {
      window.location.hash = 'brand-guidelines';
    } else {
      window.location.hash = 'hero';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const years = Array.from({ length: 45 }, (_, i) => (2026 - i).toString());
  const makes = ['MINI'];
  const miniModels = [
    'Cooper', 'Cooper S', 'Cooper SE', 'Countryman', 'Countryman S',
    'Clubman', 'Clubman S', 'Convertible', 'Convertible S',
    'John Cooper Works', 'Countryman JCW', 'Clubman JCW',
    'Paceman', 'Roadster', 'Coupe', 'Electric'
  ];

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

  const recentMiniSearches = [
    { vin: "WMWXM7C05P2R12345", year: "2023", model: "Cooper S" },
    { vin: "WMWXR9C09N2Q87654", year: "2022", model: "Countryman" },
    { vin: "WMWWG9C07M3E54321", year: "2021", model: "Clubman S" },
    { vin: "WMWZP3C59F3B11111", year: "2015", model: "Convertible" },
    { vin: "WMWSU3C56HT987654", year: "2017", model: "Cooper JCW" },
    { vin: "WMWZG3C5XFWR22222", year: "2015", model: "Cooper S" },
    { vin: "WMWXM9C03R2S44444", year: "2024", model: "Electric" },
    { vin: "WMWKU3C53G2T33333", year: "2016", model: "Paceman S" },
    { vin: "WMWWH9C00L2P55555", year: "2020", model: "Clubman JCW" },
    { vin: "WMWXM5C02P3R66666", year: "2023", model: "Countryman JCW" },
    { vin: "WMWSU3C56KT77777", year: "2019", model: "Cooper" },
    { vin: "WMWWG5C55M3E88888", year: "2021", model: "Clubman" }
  ];

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim() && activeTab === 'vin') return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowSampleModal(true);
    }, 600);
  };

  const faqList = [
    {
      q: "Can I look up the original window sticker by VIN?",
      a: "Yes, you can look up the original window sticker with the VIN using a window sticker lookup tool. To get one, simply enter the VIN, year, make, model or even license plate number into the form on this page. You can also get MINI window stickers through dealerships, the official MINI USA website, and MINI Cooper enthusiast forums."
    },
    {
      q: "Does Carfax have original window stickers?",
      a: "No, Carfax does not provide original window stickers. If you want to get one, you will need to use other means like our MINI window sticker lookup tool."
    },
    {
      q: "What can you find on the Monroney label?",
      a: "You can find the following on a Monroney label: Manufacturer's Suggested Retail Price (MSRP), Vehicle description (make, model, year, trim, exterior and interior colors), Standard equipment and features, Options and packages, Total price, Warranty information, NHTSA Safety ratings, Fuel economy and environmental Impact, QR Codes, and more."
    },
    {
      q: "Does this work for classic or older MINI models?",
      a: "Yes. Our tool supports classic Mini VINs for vintage models produced before the 2001 BMW-era MINI relaunch, including original Austin Mini, Mini Cooper S, and Rover Mini variants."
    },
    {
      q: "What is the difference between a window sticker and a build sheet?",
      a: "A window sticker (Monroney label) is the consumer-facing price and equipment list. A build sheet is the factory production document showing the technical assembly specifications and option codes."
    },
    {
      q: "Can I check MINI options by VIN?",
      a: "Yes. The full window sticker includes all factory-installed options, packages, option codes, and their individual prices — including MINI's Chili, Pepper, Excitement, and JCW packages."
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-surface)] text-[var(--text-primary)] font-sans selection:bg-[var(--navy-primary)] selection:text-[var(--text-primary)] relative overflow-x-hidden">
           {/* ============================================================
          TOP ANNOUNCEMENT BAR
      ============================================================ */}
      <div className="bg-[var(--navy-dark)] text-[11px] font-sans tracking-[0.18em] uppercase text-[var(--bg-cream)] py-2.5 px-4 text-center font-medium">
        <span>Official MINI Cooper Monroney &amp; Build Record Database &nbsp;·&nbsp; 100% Factory Accurate</span>
      </div>

      {/* ============================================================
          NAVIGATION HEADER
      ============================================================ */}
      <header className="sticky top-0 z-50 bg-[var(--bg-surface)] border-b border-[var(--border-ivory)] shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 h-[72px] flex items-center justify-between">
          
          {/* Brand Logo */}
          <button 
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 cursor-pointer focus:outline-none shrink-0"
          >
            <span className="font-sans font-bold text-xl sm:text-2xl tracking-[0.12em] text-[var(--text-primary)] uppercase">
              MINI
            </span>
            <span className="text-[10px] font-sans tracking-[0.22em] text-[var(--navy-primary)] uppercase font-bold hidden sm:inline">
              Window Sticker
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10 text-[13.5px] font-semibold">
            <button 
              onClick={() => navigateTo('decoder')}
              className={`transition-colors cursor-pointer border-b-2 pb-0.5 ${
                currentPage === 'decoder'
                  ? 'text-[var(--text-primary)] border-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)] hover:border-[var(--text-primary)]'
              }`}
            >
              MINI VIN Decoder
            </button>
            <button
              onClick={() => navigateTo('blog')}
              className={`transition-colors cursor-pointer border-b-2 pb-0.5 ${
                currentPage === 'blog'
                  ? 'text-[var(--text-primary)] border-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)] hover:border-[var(--text-primary)]'
              }`}
            >
              Blog
            </button>
          </nav>

          {/* Right: Login + Get Sticker */}
          <div className="hidden lg:flex items-center gap-6">
            <button 
              onClick={() => navigateTo('home')}
              className="text-[13.5px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Login
            </button>
            <a 
              href="#vin-lookup-form"
              className="btn-primary text-[13px]"
            >
              Get Sticker
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md border border-[var(--border-ivory)] text-[var(--text-primary)] hover:bg-[var(--bg-cream)] cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[var(--bg-surface)] border-t border-[var(--border-ivory)] px-6 py-4 space-y-1">
            <button onClick={() => { navigateTo('home'); setMobileMenuOpen(false); }} className="block w-full text-left py-3 px-2 text-sm font-semibold text-[var(--text-secondary)] border-b border-[var(--border-ivory)] hover:text-[var(--text-primary)]">Home</button>
            <button onClick={() => { navigateTo('decoder'); setMobileMenuOpen(false); }} className="block w-full text-left py-3 px-2 text-sm font-semibold text-[var(--text-secondary)] border-b border-[var(--border-ivory)] hover:text-[var(--text-primary)]">MINI VIN Decoder</button>
            <button onClick={() => { navigateTo('blog'); setMobileMenuOpen(false); }} className="block w-full text-left py-3 px-2 text-sm font-semibold text-[var(--text-secondary)] border-b border-[var(--border-ivory)] hover:text-[var(--text-primary)]">Blog</button>
            <div className="pt-4">
              <a href="#vin-lookup-form" onClick={() => setMobileMenuOpen(false)} className="w-full flex justify-center btn-primary text-xs py-3">Get Sticker</a>
            </div>
          </div>
        )}
      </header>


      {/* ============================================================
          PAGE ROUTING
      ============================================================ */}
      {currentPage === 'decoder' ? (
        <BmwVinDecoderPage 
          onNavigateHome={() => navigateTo('home')}
          onNavigateBlog={() => navigateTo('blog')}
          onOpenSampleModal={() => setShowSampleModal(true)}
          onOpenVinHelpModal={() => setShowVinHelpModal(true)}
        />
      ) : currentPage === 'blog' ? (
        <BlogPage 
          onNavigateHome={() => navigateTo('home')}
          onNavigateDecoder={() => navigateTo('decoder')}
          onOpenSampleModal={() => setShowSampleModal(true)}
        />
      ) : currentPage === 'brand-guidelines' ? (
        <BrandGuidelinesPage 
          onNavigateHome={() => navigateTo('home')}
        />
      ) : (
        <>
              {/* ============================================================
          HERO SECTION — Automotive Editorial Style
      ============================================================ */}
      <section id="hero" className="relative py-16 sm:py-24 lg:py-32 px-5 sm:px-7 lg:px-10 max-w-7xl mx-auto overflow-hidden bg-[var(--bg-ivory)]">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* LEFT SIDE — Typography */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold">
                Precision &amp; Character
              </span>
            </div>
            
            <h1 className="editorial-h1 text-[var(--navy-dark)] mb-6">
              MINI Window Sticker Built for Accuracy
            </h1>
            
            <p className="editorial-body max-w-xl mx-auto lg:mx-0">
              Get the original window sticker (Monroney label) for any MINI Cooper vehicle instantly using the 17-character VIN, license plate, or classic chassis number.
            </p>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 opacity-70">
              <div className="text-center lg:text-left">
                <p className="editorial-h3 text-[var(--navy-primary)] mb-1">85M+</p>
                <p className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">Records</p>
              </div>
              <div className="w-px h-10 bg-[var(--border-ivory)]"></div>
              <div className="text-center lg:text-left">
                <p className="editorial-h3 text-[var(--navy-primary)] mb-1">24/7</p>
                <p className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">Access</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — Elevated Lookup Form */}
          <div className="flex-1 w-full max-w-md relative z-20">
            <div id="vin-lookup-form" className="surface-card p-6 sm:p-10">
              
              {/* Mode Selector Tabs */}
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <button
                  type="button"
                  onClick={() => setActiveTab('vin')}
                  className={`px-4 py-2 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === 'vin'
                      ? 'bg-[var(--navy-primary)] text-white'
                      : 'bg-[var(--bg-cream)] text-[var(--text-secondary)] hover:bg-[var(--border-ivory)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  By VIN
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('plate')}
                  className={`px-4 py-2 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === 'plate'
                      ? 'bg-[var(--navy-primary)] text-white'
                      : 'bg-[var(--bg-cream)] text-[var(--text-secondary)] hover:bg-[var(--border-ivory)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  By Plate
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('year')}
                  className={`px-4 py-2 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === 'year'
                      ? 'bg-[var(--navy-primary)] text-white'
                      : 'bg-[var(--bg-cream)] text-[var(--text-secondary)] hover:bg-[var(--border-ivory)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  By YMM
                </button>
              </div>

              <form onSubmit={handleLookup} className="space-y-4">
                
                {/* TAB 1: By VIN */}
                {activeTab === 'vin' && (
                  <div className="space-y-3">
                    <div className="relative">
                      <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value.toUpperCase())}
                        placeholder="Enter 17-Character VIN"
                        className="form-input-standard tracking-vin uppercase"
                        maxLength={17}
                      />
                    </div>
                  </div>
                )}

                {/* TAB 2: By U.S License Plate */}
                {activeTab === 'plate' && (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={plateNumber}
                      onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                      placeholder="License Plate"
                      className="form-input-standard tracking-wide uppercase"
                    />
                    <div className="relative">
                      <select
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                        className="form-input-standard appearance-none cursor-pointer"
                      >
                        <option value="">Select State</option>
                        {usStates.map((st) => (
                          <option key={st.code} value={st.code}>
                            {st.name} ({st.code})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[var(--text-secondary)] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                )}

                {/* TAB 3: By Year, Make, Model */}
                {activeTab === 'year' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <select
                          value={selectedYear}
                          onChange={(e) => setSelectedYear(e.target.value)}
                          className="form-input-standard appearance-none cursor-pointer"
                        >
                          <option value="">Year</option>
                          {years.map((yr) => (
                            <option key={yr} value={yr}>{yr}</option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[var(--text-secondary)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>

                      <div className="relative">
                        <select
                          value={selectedMake}
                          onChange={(e) => setSelectedMake(e.target.value)}
                          className="form-input-standard appearance-none cursor-pointer"
                        >
                          <option value="MINI">MINI</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-[var(--text-secondary)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div className="relative">
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="form-input-standard appearance-none cursor-pointer"
                      >
                        <option value="">Select Model</option>
                        {miniModels.map((mdl) => (
                          <option key={mdl} value={mdl}>{mdl}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[var(--text-secondary)] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="Email Address"
                      className="form-input-standard"
                    />
                  </div>
                )}
                
                {/* Submit CTA Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="btn-primary w-full py-4 text-sm tracking-wider uppercase flex items-center justify-center gap-2"
                  >
                    {isSearching ? 'Decoding Factory Data...' : 'Get Window Sticker'}
                    {!isSearching && <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>

                {/* Footer Helper Links */}
                <div className="flex items-center justify-center gap-4 pt-4 text-xs font-medium text-[var(--text-secondary)]">
                  <button
                    type="button"
                    onClick={() => setShowVinHelpModal(true)}
                    className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    Find VIN
                  </button>
                  <span className="opacity-40">|</span>
                  <button
                    type="button"
                    onClick={() => setShowSampleModal(true)}
                    className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    View Sample
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          EDITORIAL STATEMENT — "The Official Monroney Record"
      ============================================================ */}
      <section className="py-20 lg:py-32 px-5 sm:px-7 lg:px-10 text-center max-w-4xl mx-auto">
        <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-4">
          MINI Heritage
        </span>
        <h2 className="editorial-h2 text-[var(--navy-primary)] mb-6">
          The Official Monroney Record
        </h2>
        <p className="editorial-body text-lg leading-relaxed">
          Get the window sticker (Monroney label) for any MINI vehicle instantly using the 17-character VIN. Our tool decodes the original manufacturer data for all MINI models, including classic vehicles, providing you with a complete, printable PDF of the original window sticker.
        </p>
      </section>

      {/* ============================================================
          INFORMATION GRID — "Everything on Your Original MINI Window Sticker"
      ============================================================ */}
      <section id="everything" className="py-16 sm:py-24 max-w-7xl mx-auto px-5 sm:px-7 lg:px-10 bg-[var(--bg-ivory)]">
        <div className="mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">
            Production Archive
          </span>
          <h2 className="editorial-h2 text-[var(--navy-dark)] mb-4">
            Everything on Your Original <br className="hidden sm:block" />MINI Window Sticker
          </h2>
          <p className="editorial-body max-w-2xl">
            Your factory MINI window sticker is the complete production record for your specific MINI Cooper vehicle. It includes:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {[
            {
              num: "01",
              title: "Vehicle Identity and Build Details",
              desc: "Model year, make, model, trim, body style, engine, and drivetrain. MINI VIN decoder provides instant access to these factory specifications."
            },
            {
              num: "02",
              title: "Factory-Installed Options and Packages",
              desc: "Engine type, transmission, drivetrain layout, suspension, and steering systems. Check MINI options by VIN to verify every feature originally equipped."
            },
            {
              num: "03",
              title: "Original MSRP and Pricing Breakdown",
              desc: "Base MSRP, factory-installed options with individual prices, destination charges, and Total MSRP. Get the original MSRP by VIN to understand your vehicle's true value."
            },
            {
              num: "04",
              title: "Fuel Economy and Environmental Ratings",
              desc: "Official EPA fuel economy ratings, annual fuel cost estimates, and greenhouse gas ratings. MINI fuel economy data helps you compare running costs."
            },
            {
              num: "05",
              title: "NHTSA Safety Ratings and Warranty",
              desc: "NHTSA crash test ratings (if available) and the original factory warranty information. Use our MINI recall check by VIN to identify open safety issues."
            },
            {
              num: "06",
              title: "Exterior Paint Code and Interior Trim",
              desc: "Factory paint code and interior trim, essential for repairs or restorations. Find your MINI paint code by VIN for exact color matching."
            }
          ].map((item, idx) => (
            <div 
              key={idx}
              className="border-t border-[var(--border-ivory)] pt-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-sm text-[var(--accent-cognac)] font-bold tracking-widest">{item.num}</span>
                <div className="w-8 h-px bg-[var(--accent-cognac)] opacity-40"></div>
              </div>
              <h3 className="editorial-h3 text-[var(--navy-primary)] mb-3">
                {item.title}
              </h3>
              <p className="editorial-body text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SAMPLE STICKER & INTERACTIVE LENS
      ============================================================ */}
      <section className="py-20 lg:py-32 bg-[var(--bg-cream)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">
                  Monroney Preview
                </span>
                <h2 className="editorial-h2 text-[var(--navy-dark)] leading-tight">
                  View a Sample MINI Window Sticker
                </h2>
              </div>
              <p className="editorial-body">
                A sample window sticker shows you everything you should expect in a MINI window sticker with our tool. Check out the vehicle’s features, fuel economy, options, MSRP breakdown, and option codes.
              </p>
              
              <div className="pt-6">
                <button 
                  onClick={() => setShowSampleModal(true)}
                  className="btn-navy"
                >
                  View Sample Window Sticker
                </button>
              </div>
            </div>

            {/* Right Column: High Contrast Report Preview */}
            <div className="lg:col-span-7">
              <div className="bg-white p-2 rounded-xl shadow-[0_20px_60px_-15px_rgba(24,43,58,0.15)] border border-[var(--border-ivory)] transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="rounded-lg overflow-hidden border border-gray-100 relative">
                  <img src="/mini-window-sticker-sample.png" alt="Sample MINI Window Sticker" className="w-full h-auto opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-dark)]/10 to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================
          WHY CHOOSE US — Deep Navy
      ============================================================ */}
      <section className="py-20 lg:py-32 bg-[var(--navy-primary)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">Verified Reliability</span>
            <h2 className="editorial-h2 text-[var(--bg-surface)]">
              Why Choose Us for Your MINI Window Sticker
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                num: "01",
                title: "Most Comprehensive MINI Database",
                desc: "We retrieve data directly from the manufacturer's records, ensuring 100% accuracy for your specific VIN. Our database covers every MINI Cooper sold in the U.S., including classic Mini models with non-standard VIN formats."
              },
              {
                num: "02",
                title: "Instant Access and Download",
                desc: "Get your sticker instantly after payment, ready to save as a PDF or print. No waiting for dealership appointments or navigating slow official websites."
              },
              {
                num: "03",
                title: "Dedicated Customer Support",
                desc: "Our team is here to help via 24/7 live chat or email at support@minicooperwindowsticker.com. We're committed to your satisfaction."
              },
              {
                num: "04",
                title: "Support Classic Models",
                desc: "Older Minis, especially classic heritage editions, can have shorter VIN formats between 5 and 14 digits because the 17-digit standard became common after 1981. We also support classic VIN formats, which collectors often deal with."
              }
            ].map((item, idx) => (
              <div key={idx} className="p-8 sm:p-10 bg-white/[0.04] border border-white/[0.08] rounded-xl">
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-mono text-sm text-[var(--accent-cognac)] font-bold">{item.num}</span>
                  <div className="w-6 h-px bg-[var(--accent-cognac)] opacity-40"></div>
                </div>
                <h3 className="editorial-h3 text-[var(--bg-surface)] mb-3">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          TRENDING MINI MODELS — Warm Ivory
      ============================================================ */}
      <section className="py-20 lg:py-28 bg-[var(--bg-ivory)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          
          <div className="flex items-center justify-between mb-12">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">Curated Archive</span>
              <h2 className="editorial-h2 text-[var(--navy-dark)]">
                Trending MINI Models &amp; Window Stickers
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setActiveModelIndex((prev) => (prev === 0 ? 3 : prev - 1))}
                className="w-10 h-10 rounded-lg border border-[var(--border-ivory)] bg-[var(--bg-surface)] flex items-center justify-center hover:bg-[var(--navy-primary)] hover:text-white transition-colors cursor-pointer text-[var(--text-primary)]"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setActiveModelIndex((prev) => (prev === 3 ? 0 : prev + 1))}
                className="w-10 h-10 rounded-lg border border-[var(--border-ivory)] bg-[var(--bg-surface)] flex items-center justify-center hover:bg-[var(--navy-primary)] hover:text-white transition-colors cursor-pointer text-[var(--text-primary)]"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Featured Left Card */}
            <div className="lg:col-span-5 surface-card p-8 flex flex-col justify-between bg-[var(--bg-surface)] border border-[var(--border-ivory)] rounded-xl">
              <div>
                <span className="inline-flex items-center text-[10px] py-1 mb-4 font-bold uppercase tracking-wider text-[var(--accent-cognac)]">
                  Featured Model Record
                </span>
                <h3 className="editorial-h3 text-[var(--navy-primary)] mb-2">
                  MINI Cooper JCW &amp; Countryman
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">
                  Complete OEM window sticker recreation showing Chili Package, panoramic moonroof, JCW sport seats, and Harman Kardon audio — the full MINI performance story.
                </p>
              </div>
              <div className="pt-6 border-t border-[var(--border-ivory)] flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase text-[var(--text-secondary)]">Factory VIN Code</div>
                  <div className="font-mono text-xs text-[var(--navy-primary)] font-semibold">WMWXM7C05P2R12345</div>
                </div>
                <button
                  onClick={() => { setSearchValue("WMWXM7C05P2R12345"); setActiveTab('vin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="btn-primary text-xs py-2 px-4"
                >
                  Decode
                </button>
              </div>
            </div>

            {/* Right Mini Cards Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "MINI Countryman S ALL4", spec: "ALL4 AWD · 2.0L Turbo", vin: "WMWXR9C09N2Q87654", year: "2024" },
                { name: "MINI Clubman JCW ALL4", spec: "B48 Turbo · JCW Sport Exhaust", vin: "WMWWH9C00L2P55555", year: "2023" },
                { name: "MINI Cooper SE Electric", spec: "32.6 kWh Battery · FWD", vin: "WMWXM9C03R2S44444", year: "2023" },
                { name: "MINI Convertible Cooper S", spec: "Sport Auto · Chili Package", vin: "WMWZP3C59F3B11111", year: "2022" }
              ].map((car, i) => (
                <div key={i} className="surface-card p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] mb-2 font-mono">
                      <span>{car.year}</span>
                      <span className="text-[var(--accent-cognac)] font-bold text-[10px]">Verified</span>
                    </div>
                    <h4 className="font-sans text-base font-semibold text-[var(--navy-primary)] mb-1">
                      {car.name}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] mb-4">
                      {car.spec}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-ivory)] flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">{car.vin.slice(0, 10)}...</span>
                    <button
                      onClick={() => { setSearchValue(car.vin); setActiveTab('vin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="text-xs font-semibold text-[var(--accent-cognac)] hover:text-[var(--accent-hover)] flex items-center gap-1 cursor-pointer"
                    >
                      Lookup <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================
          HOW TO GET A MINI WINDOW STICKER — Deep Navy
      ============================================================ */}
      <section className="py-20 lg:py-32 bg-[var(--navy-primary)]">
        <div className="max-w-5xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="mb-16 text-center">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">Instructions</span>
            <h2 className="editorial-h2 text-[var(--bg-surface)]">
              How Do I Get the Window Sticker for My MINI Cooper?
            </h2>
            <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
              If you need a window sticker for your MINI Cooper, there are several methods you can try. The most convenient method is an online lookup.
            </p>
          </div>

          <div className="space-y-0 mb-16">
            {[
              {
                step: "01",
                title: "Locate your MINI's VIN",
                text: "Find the 17-character VIN (or shorter in classic Minis). You can typically find it on the driver's side dashboard, door jamb, or the car's registrations."
              },
              {
                step: "02",
                title: "Enter the VIN in the Form",
                text: "Put the VIN in the provided form on this page. Alternatively, you can also enter the year, make, and model of the vehicle or the license plate number if the VIN is unavailable."
              },
              {
                step: "03",
                title: "Receive Your MINI Window Sticker",
                text: "Click 'Get Window Sticker' to preview your sticker. Complete the secure checkout process to instantly download or print your high-resolution window sticker PDF."
              }
            ].map((s, idx) => (
              <div key={idx} className="py-8 border-t border-white/[0.08] flex items-start gap-8">
                <div className="font-sans text-4xl sm:text-5xl font-bold text-[var(--accent-cognac)] shrink-0 opacity-80 w-20 text-right">
                  {s.step}
                </div>
                <div>
                  <h3 className="editorial-h3 text-[var(--bg-surface)] mb-2">
                    {s.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed max-w-lg">
                    {s.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Alternative Methods Section */}
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-8 sm:p-10 mb-12">
            <h4 className="font-sans text-lg font-semibold text-[var(--bg-surface)] mb-5">
              Other Methods for Getting a MINI Window Sticker:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-white/60">
              <div>
                <strong className="text-[var(--bg-surface)] block font-sans text-sm mb-1">Online Forums:</strong>
                Many enthusiasts upload copies, but chances of finding an exact matching VIN build are low.
              </div>
              <div>
                <strong className="text-[var(--bg-surface)] block font-sans text-sm mb-1">Dealerships:</strong>
                Most dealerships can access databases, but require in-person visits and appointments.
              </div>
              <div>
                <strong className="text-[var(--bg-surface)] block font-sans text-sm mb-1">MINI USA Website:</strong>
                Customer service may assist, but request processing often takes significant time.
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href="#vin-lookup-form"
              className="btn-primary text-sm py-4 px-10"
            >
              Get a MINI Window Sticker
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          SUPPORTED MINI MODELS GRID — Warm Ivory
      ============================================================ */}
      <section className="py-20 lg:py-28 bg-[var(--bg-ivory)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">Model Catalog</span>
            <h2 className="editorial-h2 text-[var(--navy-dark)]">
              Find the Window Sticker for All MINI Models
            </h2>
            <p className="editorial-body mt-3">
              Our database covers all MINI models and vehicle types, including hatchbacks, convertibles, crossovers, and classic heritage editions:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-center text-sm">
            {[
              "Cooper", "Cooper S", "Cooper SE", "Countryman",
              "Clubman", "Clubman JCW", "Convertible", "Electric",
              "JCW", "Paceman", "Roadster", "Coupe",
              "Countryman JCW", "Countryman S", "Clubman S", "Classic Mini"
            ].map((model, idx) => (
              <button
                key={idx}
                onClick={() => { setSearchValue(model); setActiveTab('vin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="p-4 rounded-xl font-medium text-[var(--navy-primary)] border border-[var(--border-ivory)] bg-[var(--bg-surface)] hover:border-[var(--accent-cognac)] hover:text-[var(--accent-cognac)] transition-all cursor-pointer"
              >
                {model}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          RECENTLY SEARCHED VINS — Deep Navy
      ============================================================ */}
      <section className="py-20 lg:py-28 bg-[var(--navy-primary)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-2">Live Feed</span>
              <h2 className="editorial-h2 text-[var(--bg-surface)]">
                Recently Searched MINI Window Stickers by VIN
              </h2>
              <p className="text-white/50 text-sm mt-1">Latest vehicle checks for MINI Cooper</p>
            </div>
            <div className="inline-flex items-center gap-2 text-[10px] py-1.5 px-3 font-bold uppercase tracking-wider text-[var(--accent-cognac)] bg-white/[0.06] rounded-md border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cognac)] animate-pulse" /> Refreshes Daily
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {recentMiniSearches.map((item, idx) => (
              <button
                key={idx}
                onClick={() => { setSearchValue(item.vin); setActiveTab('vin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="p-4 text-left group bg-white/[0.04] border border-white/[0.08] rounded-xl hover:border-[var(--accent-cognac)]/40 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono uppercase text-white/50">{item.year} {item.model}</span>
                  <ArrowRight className="w-3 h-3 text-[var(--accent-cognac)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="font-mono text-xs sm:text-sm font-semibold text-[var(--bg-surface)] group-hover:text-[var(--accent-cognac)] transition-colors">
                  {item.vin}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ SECTION — Warm Ivory
      ============================================================ */}
      <section id="faq" className="py-20 lg:py-32 bg-[var(--bg-ivory)]">
        <div className="max-w-4xl mx-auto px-5 sm:px-7 lg:px-10">
          <div className="mb-14 text-center">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-3">
              Knowledge Base
            </span>
            <h2 className="editorial-h2 text-[var(--navy-primary)]">
              Frequently Asked Questions
            </h2>
            <p className="editorial-body mt-3">
              Common questions regarding MINI VIN lookups and factory Monroney window stickers.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-ivory)]">
            {faqList.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-6">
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

      {/* ============================================================
          AUTHENTICITY CTA — Deep Navy
      ============================================================ */}
      <section className="py-20 lg:py-32 bg-[var(--navy-primary)]">
        <div className="max-w-5xl mx-auto px-5 sm:px-7 lg:px-10 text-center">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-4">
            Instant Factory Verification
          </span>
          <h2 className="editorial-h1 text-[var(--bg-cream)] mb-6">
            Authenticity With Every VIN
          </h2>
          <p className="text-white/60 text-base max-w-xl mx-auto mb-10 leading-relaxed">
            Reconstruct official MINI Cooper Monroney labels with 100% factory accuracy directly from OEM assembly records.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#vin-lookup-form"
              className="btn-primary text-sm py-4 px-10"
            >
              Get Your Window Sticker
            </a>
            <button
              onClick={() => setShowSampleModal(true)}
              className="btn-outline text-sm py-4 px-10 !text-[var(--bg-surface)] !border-white/20 hover:!bg-white/10"
            >
              View Sample Sticker
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateHome={() => navigateTo('home')}
        onNavigateDecoder={() => navigateTo('decoder')}
        onNavigateBlog={() => navigateTo('blog')}
        onOpenSampleModal={() => setShowSampleModal(true)}
      />
      </>
      )}

      {/* ============================================================
          MODALS
      ============================================================ */}

      {/* Sample Window Sticker Modal */}
      {showSampleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--navy-dark)]/80 backdrop-blur-sm">
          <div className="bg-[var(--bg-surface)] max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-xl p-6 sm:p-10 shadow-2xl relative border border-[var(--border-ivory)]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[var(--border-ivory)]">
              <div>
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-2">OFFICIAL MONRONEY RECORD</span>
                <h3 className="editorial-h3 text-[var(--navy-primary)]">
                  MINI Cooper Factory Window Sticker Preview
                </h3>
              </div>
              <button 
                onClick={() => setShowSampleModal(false)}
                className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent-cognac)] rounded-md hover:bg-[var(--bg-cream)] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[var(--bg-cream)] p-4 sm:p-8 rounded-lg border border-[var(--border-ivory)] overflow-hidden flex items-center justify-center">
              <img 
                src="/mini-window-sticker-sample.png" 
                alt="MINI Cooper Factory Monroney Window Sticker Sample" 
                className="max-w-full h-auto rounded shadow-sm border border-[var(--border-ivory)]"
              />
            </div>

            <div className="mt-8 flex justify-end gap-4">
              <button 
                onClick={() => { alert("Downloading MINI Cooper Window Sticker PDF..."); setShowSampleModal(false); }}
                className="btn-primary text-sm py-3 px-8 gap-2 flex items-center justify-center"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
              <button 
                onClick={() => window.print()}
                className="btn-navy text-sm py-3 px-8 gap-2 flex items-center justify-center bg-white !text-[var(--navy-primary)] border border-[var(--navy-primary)] hover:!bg-[var(--bg-cream)]"
              >
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Where to Find VIN Modal */}
      {showVinHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--navy-dark)]/80 backdrop-blur-sm">
          <div className="bg-[var(--bg-surface)] max-w-xl w-full rounded-xl p-6 sm:p-10 shadow-2xl relative border border-[var(--border-ivory)]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[var(--border-ivory)]">
              <div>
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[var(--accent-cognac)] font-bold block mb-2">IDENTIFIER GUIDE</span>
                <h3 className="editorial-h3 text-[var(--navy-primary)]">Where to Find Your MINI Cooper VIN</h3>
              </div>
              <button 
                onClick={() => setShowVinHelpModal(false)}
                className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent-cognac)] rounded-md hover:bg-[var(--bg-cream)] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-[var(--text-secondary)] leading-relaxed">
              {[
                { n: '1', title: "Driver's Side Windshield", text: "Look through the lower driver's side corner of the windshield glass from outside." },
                { n: '2', title: "Driver's Door Jamb / B-Pillar", text: "Open the driver's front door and inspect the black certification sticker adhered to the pillar." },
                { n: '3', title: "Vehicle Registration & Insurance", text: "Your 17-character VIN is printed on your official state registration card and insurance policy." },
              ].map((item) => (
                <div key={item.n} className="flex gap-5 items-start p-5 bg-[var(--bg-cream)] border border-[var(--border-ivory)] rounded-lg">
                  <div className="font-sans text-3xl font-bold text-[var(--accent-cognac)] shrink-0 opacity-80 w-8 text-right">
                    {item.n}
                  </div>
                  <div>
                    <strong className="text-[var(--navy-primary)] block font-sans text-base mb-1">{item.title}</strong>
                    {item.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button 
                onClick={() => setShowVinHelpModal(false)}
                className="btn-primary text-sm py-3 px-10"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action CTA */}
      <FloatingCta 
        currentPage={currentPage}
        onNavigateHome={() => navigateTo('home')}
        onNavigateBrandGuidelines={() => navigateTo('brand-guidelines')}
      />

    </div>
  );
}
