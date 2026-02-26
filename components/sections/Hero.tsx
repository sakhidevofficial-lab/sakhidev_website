"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20">

      {/* Background Nature Image (Valence Style) */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop')` }}
      />

      {/* Premium Overlay for Contrast & Seamless Light-to-White transition */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-transparent via-60% to-white" />

      <div className="relative z-20 max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* Left Content Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          {/* Authority Badge - Valence Inspired Minimalism */}
          <div className="inline-flex items-center gap-3 px-4 py-2 mb-8 border border-white/30 rounded-full bg-white/10 backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span className="text-white text-[10px] font-black uppercase tracking-[0.3em]">
              Sakhidev AI Transformation Model™
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-white mb-8 tracking-tighter leading-[0.95] md:leading-[0.9]">
            Intelligent AI <br />
            <span className="font-medium italic">Solutions for SMEs</span>
          </h1>

          <p className="max-w-lg text-white/90 text-lg md:text-xl mb-12 leading-relaxed font-light">
            We engineer autonomous systems that eliminate manual chaos and scale global SME operations with measurable ROI.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <Link
              href="/contact"
              className="px-10 py-5 bg-white text-slate-900 rounded-full font-black text-xs uppercase tracking-[0.2em] transition-all shadow-2xl hover:bg-slate-100 hover:-translate-y-1 active:scale-95 flex items-center gap-3"
            >
              Book Strategy Call <ArrowRight size={18} />
            </Link>

            <button className="flex items-center gap-3 text-white font-bold group">
              <div className="w-12 h-12 rounded-full border border-white/50 flex items-center justify-center group-hover:bg-white group-hover:text-slate-900 transition-all">
                <Play size={16} className="fill-current ml-1" />
              </div>
              <span className="text-sm uppercase tracking-widest font-light">Watch Demo</span>
            </button>
          </div>

          {/* Trust Metrics Strip - White Glassmorphism */}
          <div className="mt-16 pt-10 border-t border-white/20 flex flex-wrap gap-8 md:gap-12">
            {[
              { label: "Efficiency", val: "95%" },
              { label: "Automation", val: "24/7" },
              { label: "ROI Growth", val: "3x" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-2xl font-black text-white tracking-tighter">{stat.val}</div>
                <div className="text-white/70 text-[9px] font-black uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Visual Side - Valence Signature Floating Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Floating Metric Badge (Top Right) */}
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute top-0 right-0 z-30 bg-white/10 backdrop-blur-2xl p-6 rounded-[30px] border border-white/20 text-white hidden lg:block"
          >
            <div className="text-4xl font-black mb-1">426k+</div>
            <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Projects Completed</div>
          </motion.div>

          {/* Business Solution Badge (Bottom Left) */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-8 rounded-[40px] shadow-2xl z-30 border border-slate-100 hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                <CheckCircle2 size={28} />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 leading-none">291+</div>
                <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-2">Trusted Business Partners</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}