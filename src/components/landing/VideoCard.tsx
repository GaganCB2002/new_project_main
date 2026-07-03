"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export default function VideoCard({ src, title, desc }: { src: string; title: string; desc: string }) {
  const [muted, setMuted] = useState(true);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative rounded-2xl overflow-hidden border border-border/30 bg-card/40 aspect-video shadow-2xl shadow-black/10"
    >
      <video
        src={src}
        autoPlay
        loop
        muted={muted}
        playsInline
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-background/0 pointer-events-none" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
        <div>
          <h3 className="font-semibold text-sm text-white drop-shadow-lg">{title}</h3>
          <p className="text-xs text-white/60 mt-0.5 drop-shadow-lg">{desc}</p>
        </div>
        <button
          onClick={() => setMuted(!muted)}
          className="shrink-0 w-9 h-9 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center text-white hover:bg-white/25 transition-all duration-300 active:scale-85"
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </motion.div>
  );
}
