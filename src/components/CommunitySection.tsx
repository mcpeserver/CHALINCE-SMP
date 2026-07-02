import { motion } from 'motion/react';
import { MessageSquare, MessageCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function CommunitySection() {
  return (
    <section id="community" className="py-24 px-4 relative bg-gradient-to-b from-[#030005]/98 to-[#05020a] overflow-hidden">
      {/* Absolute design glows */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Title */}
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 rounded-md bg-purple-950/40 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-widest mb-4">
            Komunitas & Berita
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight mb-4 text-gray-100">
            Pusat Informasi Komunitas
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-sans text-sm sm:text-base">
            Jangan lewatkan pengumuman penting, perang terencana, maupun pembaruan sistem server. Hubungkan dirimu dengan komunitas ChaliceSMP.
          </p>
        </div>

        {/* Discord and WhatsApp Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* DISCORD COMMUNITY CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col relative rounded-2xl border border-indigo-900/30 bg-indigo-950/5 backdrop-blur-md p-6 sm:p-8 hover:border-indigo-500/30 hover:shadow-[0_0_35px_rgba(88,101,242,0.1)] transition-all duration-300"
          >
            {/* Discord Purple Line Accent */}
            <div className="absolute top-0 left-6 right-6 h-[1.5px] bg-indigo-500" />
            
            <div className="flex items-start justify-between mb-6">
              <div className="p-4 rounded-xl bg-[#5865F2]/10 border border-[#5865F2]/20 text-[#5865F2]">
                <MessageSquare className="w-8 h-8" />
              </div>
              <span className="px-2.5 py-1 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-[10px] font-mono font-bold tracking-wider text-indigo-400 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                Discord Server
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-100 mb-2">ChaliceSMP Discord</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
              Tempat berkumpulnya seluruh petarung tangguh untuk berkoordinasi, berdagang, membentuk aliansi, dan melaporkan kecurangan secara real-time.
            </p>

            {/* Crucial Subtext specified in the prompt */}
            <div className="mt-auto pt-6 border-t border-indigo-950/40">
              <span className="text-xs font-mono font-semibold text-indigo-400 uppercase block mb-4 tracking-wide">
                📢 Fast Get Information In Discord
              </span>
              <a
                href={siteConfig.links.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold bg-[#5865F2] hover:bg-[#4752C4] text-white transition-all hover:scale-[1.02] cursor-pointer shadow-[0_4px_15px_rgba(88,101,242,0.3)]"
              >
                <span>Masuk ke Discord</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* WHATSAPP CHANNEL CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col relative rounded-2xl border border-emerald-900/30 bg-emerald-950/5 backdrop-blur-md p-6 sm:p-8 hover:border-emerald-500/30 hover:shadow-[0_0_35px_rgba(16,185,129,0.1)] transition-all duration-300"
          >
            {/* WhatsApp Green Line Accent */}
            <div className="absolute top-0 left-6 right-6 h-[1.5px] bg-emerald-500" />

            <div className="flex items-start justify-between mb-6">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <MessageCircle className="w-8 h-8" />
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[10px] font-mono font-bold tracking-wider text-emerald-400 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                WhatsApp Channel
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-100 mb-2">Saluran WhatsApp</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
              Dapatkan berita instan, info event mendadak, serta status kelancaran server yang dikirimkan langsung ke aplikasi WhatsApp kamu.
            </p>

            <div className="mt-auto pt-6 border-t border-emerald-950/40">
              <span className="text-xs font-mono font-semibold text-emerald-400 uppercase block mb-4 tracking-wide flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Informasi Resmi 1 Arah
              </span>
              <a
                href={siteConfig.links.whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all hover:scale-[1.02] cursor-pointer shadow-[0_4px_15px_rgba(16,185,129,0.3)]"
              >
                <span>Ikuti Saluran WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
