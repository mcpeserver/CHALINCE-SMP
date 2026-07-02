import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Zap, Link, Flame, EyeOff, Ban, HeartHandshake, AlertTriangle } from 'lucide-react';

export default function RulesSection() {
  const rules = [
    {
      title: "Toxic Sewajarnya",
      desc: "Menjaga batas kenyamanan bersama. Kompetitif diperbolehkan, namun hindari berkata kasar berlebihan yang merusak suasana bermain.",
      icon: ShieldAlert,
      color: "border-blue-500/20 text-blue-400 bg-blue-500/5 hover:border-blue-400/40",
      glow: "rgba(59,130,246,0.15)"
    },
    {
      title: "No Promotion",
      desc: "Dilarang mempromosikan server Minecraft lain, media sosial pribadi, ataupun produk luar di platform obrolan ChaliceSMP.",
      icon: Zap,
      color: "border-purple-500/20 text-purple-400 bg-purple-500/5 hover:border-purple-400/40",
      glow: "rgba(168,85,247,0.15)"
    },
    {
      title: "No Share Link",
      desc: "Jangan membagikan tautan mencurigakan, berbahaya, ataupun tautan eksternal yang tidak memiliki kaitan resmi dengan ChaliceSMP.",
      icon: Link,
      color: "border-rose-500/20 text-rose-400 bg-rose-500/5 hover:border-rose-400/40",
      glow: "rgba(244,63,94,0.15)"
    },
    {
      title: "No Cheating or Hacking",
      desc: "Penggunaan client ilegal, cheat, hacks, xray, atau modifikasi yang memberikan keuntungan tidak adil akan dihukum secara permanen.",
      icon: Flame,
      color: "border-red-500/20 text-red-400 bg-red-500/5 hover:border-red-400/40",
      glow: "rgba(239,68,68,0.15)"
    },
    {
      title: "No Bug Abuse",
      desc: "Jika menemukan bug pada sistem game atau server, laporkan kepada staff. Memanfaatkan bug untuk keuntungan sendiri sangat dilarang.",
      icon: EyeOff,
      color: "border-cyan-500/20 text-cyan-400 bg-cyan-500/5 hover:border-cyan-400/40",
      glow: "rgba(6,182,212,0.15)"
    },
    {
      title: "No Duping",
      desc: "Menggandakan item dengan trik apa pun adalah pelanggaran berat. Ekonomi server harus tetap sehat, adil, dan kompetitif.",
      icon: Ban,
      color: "border-amber-500/20 text-amber-400 bg-amber-500/5 hover:border-amber-400/40",
      glow: "rgba(245,158,11,0.15)"
    },
    {
      title: "Be Respectful",
      desc: "Saling menghargai antar sesama petarung dan staff server. Perselisihan dalam perang bertahan hidup adalah bagian dari kompetisi game.",
      icon: HeartHandshake,
      color: "border-emerald-500/20 text-emerald-400 bg-emerald-500/5 hover:border-emerald-400/40",
      glow: "rgba(16,185,129,0.15)"
    },
    {
      title: "🚫 NO KIRIM STIKER 18+",
      desc: "Dilarang keras membagikan stiker, media, atau pesan berkonten dewasa/pornografi di saluran komunikasi komunitas mana pun.",
      icon: AlertTriangle,
      color: "border-red-600/30 text-red-500 bg-red-600/5 hover:border-red-500/50",
      glow: "rgba(220,38,38,0.25)"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="rules" className="py-24 px-4 relative bg-[#030005]/98 overflow-hidden">
      {/* Background design accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-950/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Title */}
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 rounded-md bg-red-950/40 border border-red-500/20 text-red-400 text-xs font-mono uppercase tracking-widest mb-4">
            Kitab Pertempuran
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight mb-4">
            <span className="text-gray-100">Peraturan Resmi </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-purple-500 to-indigo-500">ChaliceSMP</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-sans text-sm sm:text-base">
            Patuhi seluruh peraturan dasar ini untuk menjaga integritas kompetisi. Pelanggaran keras akan dikenakan tindakan tegas tanpa terkecuali.
          </p>
        </div>

        {/* Rules Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {rules.map((rule, idx) => {
            const IconComponent = rule.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                style={{ '--glow-color': rule.glow } as React.CSSProperties}
                className={`flex flex-col p-6 rounded-2xl border ${rule.color} backdrop-blur-sm transition-all duration-300 shadow-lg hover:shadow-[0_10px_30px_var(--glow-color)]`}
              >
                <div className="p-3 rounded-xl bg-black/40 w-fit mb-5 border border-white/5">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-gray-100 mb-2">{rule.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed font-sans mt-auto">{rule.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
