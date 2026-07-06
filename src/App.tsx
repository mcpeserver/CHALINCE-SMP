import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Copy, 
  Menu, 
  X, 
  ArrowUp, 
  Info, 
  BookOpen, 
  Users, 
  Check, 
  PhoneCall,
  ExternalLink,
  Globe
} from 'lucide-react';
import { siteConfig } from './config/site';

// Components
import Hero from './components/Hero';
import ConnectionWidget from './components/ConnectionWidget';
import RulesSection from './components/RulesSection';
import CommunitySection from './components/CommunitySection';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [navbarCopied, setNavbarCopied] = useState(false);

  const [devConfig, setDevConfig] = useState({
    name: "Ran Dev",
    whatsapp: "0895602592430",
    portfolio: "https://sfl.gl/x2ic",
    communityName: "Ran Dev Community",
    communityWebsite: "https://community.randev.com",
    communityDiscord: "https://discord.gg/9KUN2byKRM"
  });

  // Fetch developer API config
  useEffect(() => {
    fetch("https://raw.githubusercontent.com/mcpeserver/MyAPI/main/config.json")
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setDevConfig({
            name: data.name || "Ran Dev",
            whatsapp: data.contact?.whatsapp || data.contact?.phone || "0895602592430",
            portfolio: data.website?.portfolio || "https://sfl.gl/x2ic",
            communityName: data.community?.name || "Ran Dev Community",
            communityWebsite: data.community?.website || "https://community.randev.com",
            communityDiscord: data.community?.discord || "https://discord.gg/9KUN2byKRM"
          });
        }
      })
      .catch((err) => {
        console.error("Failed to load developer config:", err);
      });
  }, []);

  // Monitor scroll for header background, scroll progress, and back to top button
  useEffect(() => {
    const handleScroll = () => {
      // Header change state
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Calculate scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const percentage = (window.scrollY / totalScroll) * 100;
        setScrollProgress(percentage);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle toast trigger
  const triggerToast = (message: string) => {
    setToastMessage(message);
    // Auto dismiss after 3 seconds
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const handleNavbarCopyIP = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.server.java.ip);
      triggerToast("IP Server Java berhasil disalin ke clipboard!");
    } catch (err) {
      triggerToast(`IP Server: ${siteConfig.server.java.ip}`);
    }
    setNavbarCopied(true);
    setTimeout(() => setNavbarCopied(false), 2000);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030005] text-gray-100 flex flex-col font-sans selection:bg-red-800 selection:text-white relative">
      
      {/* 1. SCROLL PROGRESS BAR */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-red-600 via-purple-600 to-blue-500 z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* 2. FIXED HEADER CONTAINER (Watermark + Navbar) */}
      <header className="fixed top-0 left-0 right-0 z-30 flex flex-col">
        {/* TOP WATERMARK BAR */}
        <div className="w-full bg-gradient-to-r from-red-950 via-purple-950 to-blue-950 text-white py-2 px-4 text-center border-b border-white/5 relative z-40">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-1.5 text-xs font-medium">
            <p className="text-gray-200">
              Developed by <span className="text-white font-bold">{devConfig.name}</span> (WhatsApp: <a href={`https://wa.me/${devConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline hover:text-red-400 font-bold tracking-wide transition-colors">{devConfig.whatsapp}</a>)
            </p>
            <div className="flex items-center gap-4 text-[11px] font-bold">
              <a 
                href={devConfig.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors group"
                title="Lihat Website Server Lain"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                <span>Web Server Lain</span>
                <ExternalLink className="w-3 h-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <span className="text-white/20">|</span>
              <a 
                href={devConfig.communityWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors group"
                title="Website Komunitas Developer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                <span>Komunitas Developer</span>
                <ExternalLink className="w-3 h-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* MAIN NAVBAR */}
        <div 
          className={`w-full transition-all duration-300 ${
            scrolled 
              ? 'bg-[#05020a]/95 backdrop-blur-md border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3' 
              : 'bg-transparent py-5'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            
            {/* Logo & Brand Name */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative w-10 h-10 overflow-hidden rounded-full border border-red-900/40 bg-red-950/30 p-0.5 group-hover:border-red-500/50 transition-colors">
                <img 
                  src="/logo.png" 
                  alt="ChaliceSMP Mini Logo" 
                  className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">
                  Chalice
                </span>
                <span className="font-display font-black text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-fuchsia-400">
                  SMP
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 font-sans font-semibold text-sm text-gray-300">
              <button 
                onClick={() => scrollToSection('connection')} 
                className="hover:text-blue-400 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Info className="w-4 h-4 text-blue-500" />
                <span>Akses Server</span>
              </button>
              <button 
                onClick={() => scrollToSection('rules')} 
                className="hover:text-purple-400 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-purple-500" />
                <span>Peraturan</span>
              </button>
              <button 
                onClick={() => scrollToSection('community')} 
                className="hover:text-red-400 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Users className="w-4 h-4 text-red-500" />
                <span>Komunitas</span>
              </button>
            </nav>

            {/* Desktop Action (Quick Copy IP) */}
            <div className="hidden md:block">
              <button
                onClick={handleNavbarCopyIP}
                className="group py-2 px-4 rounded-lg bg-red-950/40 hover:bg-red-900/60 border border-red-900/50 hover:border-red-500/50 text-red-400 hover:text-white font-bold tracking-wide text-xs transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(153,0,0,0.1)]"
              >
                {navbarCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>IP Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin IP</span>
                  </>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-900/50 border border-gray-800 text-gray-300 hover:text-white transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden bg-[#05020b] border-b border-gray-800"
              >
                <div className="px-4 pt-3 pb-6 space-y-4 flex flex-col font-sans font-semibold text-sm">
                  <button
                    onClick={() => scrollToSection('connection')}
                    className="w-full text-left py-2.5 px-4 rounded-xl hover:bg-blue-950/20 text-gray-300 hover:text-blue-400 transition-all flex items-center gap-3"
                  >
                    <Info className="w-5 h-5 text-blue-500" />
                    <span>Akses & Koneksi Server</span>
                  </button>
                  <button
                    onClick={() => scrollToSection('rules')}
                    className="w-full text-left py-2.5 px-4 rounded-xl hover:bg-purple-950/20 text-gray-300 hover:text-purple-400 transition-all flex items-center gap-3"
                  >
                    <BookOpen className="w-5 h-5 text-purple-500" />
                    <span>Peraturan Server</span>
                  </button>
                  <button
                    onClick={() => scrollToSection('community')}
                    className="w-full text-left py-2.5 px-4 rounded-xl hover:bg-red-950/20 text-gray-300 hover:text-red-400 transition-all flex items-center gap-3"
                  >
                    <Users className="w-5 h-5 text-red-500" />
                    <span>Pusat Informasi Komunitas</span>
                  </button>
                  <div className="pt-2">
                    <button
                      onClick={handleNavbarCopyIP}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-700 to-rose-700 text-white font-bold tracking-wide transition-all flex items-center justify-center gap-2"
                    >
                      {navbarCopied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>IP Server Berhasil Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Salin IP Server Java</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* 4. MAIN LANDING PAGE CONTENT */}
      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <Hero onCopySuccess={triggerToast} />

        {/* Connection Widget Section */}
        <ConnectionWidget onCopySuccess={triggerToast} />

        {/* Rules Section */}
        <RulesSection />

        {/* Community Section */}
        <CommunitySection />
      </main>

      {/* 5. FOOTER */}
      <footer className="bg-[#030005] border-t border-gray-900 py-16 px-4 relative overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-red-900/30 to-transparent" />
        
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
          
          {/* Footer Logo */}
          <div className="relative w-16 h-16 mb-4">
            <img 
              src="/logo.png" 
              alt="ChaliceSMP Footer Logo" 
              className="w-full h-full object-contain filter grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              referrerPolicy="no-referrer"
            />
          </div>

          <p className="text-sm font-display font-bold text-gray-500 tracking-wider uppercase mb-1">
            {siteConfig.name} &copy; 2026. All Rights Reserved.
          </p>
          <p className="text-xs text-gray-600 max-w-md mx-auto mb-8 leading-relaxed">
            ChaliceSMP adalah server Minecraft independen dan tidak memiliki asosiasi resmi dengan Mojang AB atau Microsoft Corporation.
          </p>

          {/* Developer & Community Hub - Clean, Separate Widget */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full text-left">
            {/* Developer Portfolio & Contact Card */}
            <div className="p-6 rounded-2xl border border-red-900/20 bg-gradient-to-b from-red-950/5 to-black/30 hover:border-red-500/30 transition-all duration-300 flex flex-col justify-between group shadow-lg">
              <div>
                <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest block mb-1">Official Developer</span>
                <h4 className="text-sm font-display font-bold text-gray-200 mb-2">Developed by {devConfig.name}</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  Ingin memiliki website Minecraft yang responsif, modern, dan secepat kilat seperti ini? Hubungi kami sekarang untuk mewujudkannya.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-red-950/40">
                <a
                  href={`https://wa.me/${devConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-red-300 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <span className="text-gray-700 text-xs">•</span>
                <a
                  href={devConfig.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors group/link"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Web Server Lain</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover/link:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Developer Community Hub Card */}
            <div className="p-6 rounded-2xl border border-purple-900/20 bg-gradient-to-b from-purple-950/5 to-black/30 hover:border-purple-500/30 transition-all duration-300 flex flex-col justify-between group shadow-lg">
              <div>
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-1">Developer Community</span>
                <h4 className="text-sm font-display font-bold text-gray-200 mb-2">{devConfig.communityName}</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  Mari bergabung bersama jaringan aliansi developer server kami untuk bertukar wawasan, kolaborasi proyek, dan berkembang bersama.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-purple-950/40">
                <a
                  href={devConfig.communityWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors group/link"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Website Komunitas</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover/link:translate-x-0.5 transition-transform" />
                </a>
                <span className="text-gray-700 text-xs">•</span>
                <a
                  href={devConfig.communityDiscord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  <Users className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Join Discord</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* 6. TOAST NOTIFICATION SYSTEM */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 py-3.5 px-6 rounded-xl border border-emerald-500/20 bg-emerald-950/90 backdrop-blur-md text-emerald-300 text-xs sm:text-sm font-bold tracking-wide flex items-center gap-2.5 shadow-[0_10px_30px_rgba(16,185,129,0.2)]"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Check className="w-3 h-3" />
            </div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. BACK TO TOP BUTTON */}
      <BackToTopButton />
    </div>
  );
}

// Sub-component: Back to Top Button
function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-40 p-3 sm:p-3.5 rounded-xl border border-red-500/20 bg-red-950/60 hover:bg-red-900/80 backdrop-blur-md text-red-400 hover:text-white transition-all cursor-pointer shadow-[0_4px_20px_rgba(153,0,0,0.3)] hover:scale-105 active:scale-95"
          title="Kembali ke Atas"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
