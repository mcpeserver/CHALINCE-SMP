import { motion } from 'motion/react';
import { Copy, Disc, ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/site';

interface HeroProps {
  onCopySuccess: (message: string) => void;
}

export default function Hero({ onCopySuccess }: HeroProps) {
  const handleCopyIP = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.server.java.ip);
      onCopySuccess("IP Server Java berhasil disalin ke clipboard!");
    } catch (err) {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = siteConfig.server.java.ip;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        onCopySuccess("IP Server Java berhasil disalin!");
      } catch (e) {
        onCopySuccess(`IP Server: ${siteConfig.server.java.ip}`);
      }
      document.body.removeChild(textarea);
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-36 sm:pt-40 md:pt-44 pb-16 px-4 overflow-hidden">
      {/* Background with parallax effect & overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-bg.webp" 
          alt="Minecraft Battlefield Background" 
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Deep dark gradient overlay representing Dark Velvet Black, Obsidian Night, and Purple/Crimson Glows */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050209] via-[#090214]/90 to-[#030005]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/20 via-transparent to-purple-950/20" />
        {/* Subtle glowing radial gradient in the center */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(153,0,0,0.15)_0%,transparent_60%)]" />
      </div>

      {/* Floating particles background effect */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-[20%] left-[10%] w-2 h-2 bg-red-500 rounded-full blur-[1px] animate-pulse" style={{ animationDuration: '3s' }} />
        <div className="absolute top-[40%] right-[15%] w-3 h-3 bg-purple-500 rounded-full blur-[2px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-[30%] left-[25%] w-1.5 h-1.5 bg-blue-500 rounded-full blur-[1px] animate-pulse" style={{ animationDuration: '2.5s' }} />
        <div className="absolute top-[60%] left-[8%] w-2.5 h-2.5 bg-red-600 rounded-full blur-[2px] animate-pulse" style={{ animationDuration: '5s' }} />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center justify-center">
        {/* Floating Logo with elegant animation */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 mb-8"
        >
          {/* Floating Container */}
          <motion.div
            animate={{ 
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-full h-full relative"
          >
            {/* Logo Glow Ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-red-600 via-purple-600 to-blue-500 opacity-40 blur-2xl" />
            
            {/* Circular Frame Mask */}
            <div className="absolute inset-0 rounded-full border-2 border-red-500/40 p-1 bg-gradient-to-b from-red-950 via-[#0b0416] to-[#040108] shadow-[0_0_30px_rgba(239,68,68,0.3)] overflow-hidden flex items-center justify-center">
              <img 
                src="/logo.png" 
                alt="ChaliceSMP Logo" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Server Slogan / Welcome Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-4 px-4 py-1.5 rounded-full border border-red-900/40 bg-red-950/30 backdrop-blur-md text-xs sm:text-sm font-semibold tracking-wider text-red-400 flex items-center gap-2 uppercase"
        >
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>{siteConfig.server.theme} Minecraft Server</span>
        </motion.div>

        {/* Brand Name with stylized lettering based on logo visual rules */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl sm:text-7xl md:text-8xl font-display font-extrabold tracking-tight mb-6"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-sky-400 drop-shadow-[0_0_15px_rgba(56,189,248,0.3)]">Chalice</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.3)] ml-2">SMP</span>
        </motion.h1>

        {/* Competitive hard core slogan */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl px-4 mb-10 leading-relaxed font-sans font-medium text-center"
        >
          Server Minecraft bertemakan <span className="text-red-500 font-bold">Survival War</span>. Di sini kamu <span className="text-red-400 font-extrabold underline decoration-red-600 decoration-2">membunuh atau dibunuh</span>, yang lemah akan tetap lemah dan yang kuat akan mendominasi.
        </motion.p>

        {/* Main CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 px-4 w-full justify-center max-w-md sm:max-w-none"
        >
          {/* Copy IP CTA Button */}
          <button
            onClick={handleCopyIP}
            className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-rose-700 text-white font-bold tracking-wide shadow-[0_4px_20px_rgba(153,0,0,0.4)] hover:shadow-[0_6px_30px_rgba(220,38,38,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 overflow-hidden cursor-pointer"
          >
            {/* Glossy overlay effect */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Copy className="w-5 h-5 group-hover:rotate-6 transition-transform" />
            <span>Salin IP Server</span>
          </button>

          {/* Join Discord CTA Button */}
          <a
            href={siteConfig.links.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 rounded-xl border border-blue-500/30 bg-[#5865F2]/10 hover:bg-[#5865F2]/20 backdrop-blur-md text-blue-300 font-bold tracking-wide transition-all duration-300 hover:border-blue-400/50 hover:text-white flex items-center justify-center gap-2 cursor-pointer"
          >
            <Disc className="w-5 h-5 group-hover:spin transition-all" />
            <span>Gabung Discord</span>
          </a>
        </motion.div>
      </div>

      {/* Floating scroll indicator at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10"
        onClick={() => {
          document.getElementById('connection')?.scrollIntoView({ behavior: 'smooth' });
        }}
        whileHover={{ opacity: 1, y: 3 }}
      >
        <span className="text-[10px] sm:text-xs font-mono tracking-widest text-gray-500 uppercase">Jelajahi Server</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-red-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
