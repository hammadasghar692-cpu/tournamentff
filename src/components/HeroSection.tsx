import { motion } from 'motion/react';
import { Download, Play, Trophy, Shield, Zap, Flame } from 'lucide-react';
import FFLogo from './FFLogo';

export default function HeroSection({ onExploreClick }: { onExploreClick: () => void }) {
  
  const handleDownload = () => {
    // Trigger real download stream from the user's secure Google Drive link
    window.location.href = "https://drive.usercontent.google.com/download?id=11jh1QfoFWcIMVSD4rxtFGotKCXerKH8B&export=download&authuser=0";

    // Smooth scroll to download details or trigger download
    const el = document.getElementById('download-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-section" className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden px-4 md:px-8">
      {/* Background visual graphics - Gaming Style Grid & Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111115_1px,transparent_1px),linear-gradient(to_bottom,#111115_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-35" />
      
      {/* Dynamic Glowing Blobs for Esports theme */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-orange-neon/10 blur-[150px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 left-10 w-[250px] h-[250px] rounded-full bg-gold/10 blur-[120px] pointer-events-none" />
      
      {/* Particle lines/effects wrapper */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[15%] left-[10%] w-2 h-2 rounded-full bg-orange-neon animate-ping" />
        <div className="absolute top-[40%] right-[15%] w-3 h-3 rounded-full bg-gold animate-bounce" />
        <div className="absolute bottom-[20%] left-[20%] w-2.5 h-2.5 rounded-full bg-orange-neon animate-pulse" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Esports Live Tournament Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center gap-2 bg-gradient-to-r from-orange-neon/15 to-gold/15 border border-orange-neon/40 px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(255,122,0,0.15)]"
        >
          <Flame className="w-4 h-4 text-orange-neon animate-bounce" />
          <span className="font-orbitron font-bold text-xs uppercase tracking-widest text-white">
            Daily Live Rooms & Brackets
          </span>
        </motion.div>

        {/* Brand App Name and Logo Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex items-center gap-1.5 mb-4"
        >
          <FFLogo size={58} className="hover:scale-105 transition-transform" />
          <span className="font-orbitron text-2xl font-black tracking-widest text-white uppercase">
            FF <span className="text-gradient-neon">TOURNAMENT</span>
          </span>
        </motion.div>

        {/* Large Display Heading - Pakistan's Premium Free Fire Tournament Platform */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
          className="font-orbitron text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight text-white leading-[1.05] max-w-4xl"
        >
          Pakistan's Premium <br />
          <span className="text-gradient-neon text-glow-orange">Free Fire</span>{' '}
          <span className="text-gradient-gold text-glow-gold">Tournament</span> Platform
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="font-sans text-base sm:text-xl text-slate-300 max-w-2xl mt-6 leading-relaxed"
        >
          Join daily tournaments, win real cash prizes instantly, and compete with the best players in Pakistan. Level up your gaming legacy today.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto px-4"
        >
          {/* Download APK Button */}
          <button
            onClick={handleDownload}
            className="w-full sm:w-auto group relative flex items-center justify-center gap-2.5 bg-gradient-to-r from-orange-neon to-gold text-black font-orbitron font-black tracking-wider text-sm px-8 py-4.5 rounded-xl shadow-[0_4px_25px_rgba(255,122,0,0.4)] hover:shadow-[0_4px_30px_rgba(255,122,0,0.65)] hover:scale-[1.03] transition-all cursor-pointer"
          >
            <Download className="w-5 h-5 stroke-[2.5px] group-hover:animate-bounce" />
            <span>DOWNLOAD APK</span>
            <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          {/* Join Tournament / Explore Lobbies Button */}
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto group flex items-center justify-center gap-2.5 bg-slate-950 hover:bg-slate-900 text-white font-orbitron font-black tracking-wider text-sm px-8 py-4.5 rounded-xl border-2 border-white/10 hover:border-gold/30 transition-all cursor-pointer shadow-lg"
          >
            <Play className="w-4 h-4 fill-white group-hover:text-gold group-hover:fill-gold transition-colors" />
            <span>EXPLORE LOBBIES</span>
          </button>
        </motion.div>

        {/* Floating Quick Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center items-center gap-6 md:gap-10 mt-12 text-xs font-mono text-gray-400 uppercase tracking-widest"
        >
          <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-orange-neon" /> Instant Cashout</span>
          <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-gold" /> Fair Play Verified</span>
          <span className="flex items-center gap-1.5"><Trophy className="w-4 h-4 text-orange-neon" /> PKR 5M+ Distributed</span>
        </motion.div>
      </div>
    </section>
  );
}
