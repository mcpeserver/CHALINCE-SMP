import { motion } from 'motion/react';
import { Monitor, Smartphone, Copy, Check, Hash } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/site';

interface ConnectionWidgetProps {
  onCopySuccess: (message: string) => void;
}

export default function ConnectionWidget({ onCopySuccess }: ConnectionWidgetProps) {
  const [copiedJava, setCopiedJava] = useState(false);
  const [copiedBedrock, setCopiedBedrock] = useState(false);

  const handleCopy = async (text: string, platform: 'java' | 'bedrock') => {
    try {
      await navigator.clipboard.writeText(text);
      onCopySuccess(`IP ${platform === 'java' ? 'Java' : 'Bedrock'} berhasil disalin ke clipboard!`);
    } catch (err) {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      onCopySuccess(`IP ${platform === 'java' ? 'Java' : 'Bedrock'} berhasil disalin!`);
    }

    if (platform === 'java') {
      setCopiedJava(true);
      setTimeout(() => setCopiedJava(false), 2000);
    } else {
      setCopiedBedrock(true);
      setTimeout(() => setCopiedBedrock(false), 2000);
    }
  };

  return (
    <section id="connection" className="py-24 px-4 relative bg-[#040108]/95 overflow-hidden">
      {/* Background design elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header section with scroll fade-in */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight mb-4">
            <span className="text-gray-100">Informasi Akses & </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Koneksi Server</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-sans text-sm sm:text-base">
            Masuk dan bergabung ke medan pertempuran sekarang juga. Pilih platform yang kamu gunakan dan salin alamat IP di bawah ini.
          </p>
        </div>

        {/* Grid System for Java and Bedrock */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* JAVA EDITION CARD */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col relative rounded-2xl border border-blue-900/30 bg-gradient-to-b from-blue-950/15 to-[#0b0416]/40 backdrop-blur-md p-6 sm:p-8 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(56,189,248,0.05)] transition-all duration-300"
          >
            {/* Blue accent glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
            
            {/* Header / Platform Icon */}
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                <Monitor className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">Untuk PC / Laptop</span>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-100">🖥️ JAVA EDITION</h3>
              </div>
            </div>

            {/* Connection Information List */}
            <div className="space-y-4 flex-grow">
              <div className="rounded-xl bg-black/40 border border-gray-800/60 p-4 relative overflow-hidden group">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block mb-1">Server Address</span>
                    <span className="font-mono text-sm sm:text-base font-medium text-blue-300 tracking-wide select-all">{siteConfig.server.java.ip}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(siteConfig.server.java.ip, 'java')}
                    className="p-2.5 rounded-lg border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/20 text-blue-400 hover:text-white transition-all cursor-pointer flex items-center justify-center"
                    title="Salin Alamat IP"
                  >
                    {copiedJava ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Version & Port Spec */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-black/30 border border-gray-800/40 p-4">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block mb-1">Minecraft Version</span>
                  <span className="font-sans text-sm font-semibold text-gray-300">{siteConfig.server.java.version}</span>
                </div>
                <div className="rounded-xl bg-black/30 border border-gray-800/40 p-4">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block mb-1">Port</span>
                  <span className="font-sans text-sm font-semibold text-gray-400 italic">Default</span>
                </div>
              </div>
            </div>

            {/* CTA inside Card */}
            <div className="mt-8 pt-6 border-t border-blue-950/20">
              <button
                onClick={() => handleCopy(siteConfig.server.java.ip, 'java')}
                className="w-full py-3 px-4 rounded-xl font-bold bg-blue-500/10 hover:bg-blue-500 text-blue-400 hover:text-white border border-blue-500/20 hover:border-transparent transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedJava ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>IP Berhasil Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Alamat IP Java</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* BEDROCK EDITION CARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col relative rounded-2xl border border-purple-900/30 bg-gradient-to-b from-purple-950/15 to-[#0b0416]/40 backdrop-blur-md p-6 sm:p-8 hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(168,85,247,0.05)] transition-all duration-300"
          >
            {/* Purple accent glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

            {/* Header / Platform Icon */}
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold">Untuk HP / Tablet / MCPE</span>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-100">📱 BEDROCK EDITION (MCPE)</h3>
              </div>
            </div>

            {/* Connection Information List */}
            <div className="space-y-4 flex-grow">
              <div className="rounded-xl bg-black/40 border border-gray-800/60 p-4 relative overflow-hidden group">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block mb-1">Server Address (IP)</span>
                    <span className="font-mono text-sm sm:text-base font-medium text-purple-300 tracking-wide select-all">{siteConfig.server.bedrock.ip}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(siteConfig.server.bedrock.ip, 'bedrock')}
                    className="p-2.5 rounded-lg border border-purple-500/20 bg-purple-500/5 hover:bg-purple-500/20 text-purple-400 hover:text-white transition-all cursor-pointer flex items-center justify-center"
                    title="Salin Alamat IP"
                  >
                    {copiedBedrock ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Version & Port Spec */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-black/30 border border-gray-800/40 p-4">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block mb-1">Minecraft Version</span>
                  <span className="font-sans text-sm font-semibold text-gray-300">{siteConfig.server.bedrock.version}</span>
                </div>
                <div className="rounded-xl bg-black/30 border border-gray-800/40 p-4 relative">
                  <div className="flex items-center gap-1">
                    <Hash className="w-3 h-3 text-purple-500" />
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Port</span>
                  </div>
                  <span className="font-sans text-sm font-semibold text-purple-300 tracking-wide">{siteConfig.server.bedrock.port}</span>
                </div>
              </div>
            </div>

            {/* CTA inside Card */}
            <div className="mt-8 pt-6 border-t border-purple-950/20">
              <button
                onClick={() => handleCopy(siteConfig.server.bedrock.ip, 'bedrock')}
                className="w-full py-3 px-4 rounded-xl font-bold bg-purple-500/10 hover:bg-purple-500 text-purple-400 hover:text-white border border-purple-500/20 hover:border-transparent transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedBedrock ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>IP Berhasil Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Alamat IP Bedrock</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
