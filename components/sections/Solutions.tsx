"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Cpu, BarChart3, MessageSquare, Code2 } from 'lucide-react';

const solutions = [
  { id: "automation", title: "AI Process Automation", outcome: "60% reduction", problem: "Manual tasks", icon: Cpu },
  { id: "predictive", title: "Predictive Analytics", outcome: "90% accuracy", problem: "Decision making", icon: BarChart3 },
  { id: "nlp", title: "Intelligent Engagement", outcome: "24/7 support", problem: "Response times", icon: MessageSquare },
  { id: "custom", title: "Custom AI Development", outcome: "Tailored infra", problem: "Static tools", icon: Code2 },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="py-24 bg-white text-slate-900 overflow-hidden relative"
    >
      <div className="w-full">
        {/* Header - Aligned to max-w-7xl */}
        <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl text-left">
            <div className="text-blue-600 text-[10px] font-black uppercase tracking-[0.4em] mb-6">
              Strategic Architectures
            </div>
            <h2 className="text-5xl md:text-7xl font-sans font-black text-slate-900 mb-8 tracking-tighter leading-none">
              Core AI <br /> <span className="font-medium italic text-blue-600">Solutions.</span>
            </h2>
          </div>

          <Link
            href="/solutions"
            className="px-12 py-5 bg-black text-white rounded-full font-bold text-[10px] uppercase tracking-[0.2em] transition-all flex items-center gap-4 group"
          >
            View All Architectures <ArrowRight size={16} />
          </Link>
        </div>

        {/* Full-Width Strips Stack - Grey background touches edges */}
        <div className="space-y-4">
          {solutions.map((sol, i) => (
            <div
              key={i}
              className="w-full bg-white py-1 relative"
            >
              <div className="max-w-[1600px] mx-auto">
                <div className="bg-[#d1d5db] rounded-[4.5rem] p-16 md:p-24 flex flex-col lg:flex-row gap-16 items-center shadow-lg relative overflow-hidden">

                  {/* Nature-Inspired Glass Badge (from image) */}
                  <div className="absolute top-12 left-16 lg:left-24">
                    <div className="px-6 py-2.5 rounded-full bg-blue-100/40 backdrop-blur-xl border border-blue-200/30 text-blue-700 text-[10px] font-black uppercase tracking-[0.15em] shadow-sm">
                      BUSINESS IMPACT: {sol.outcome.toUpperCase()}
                    </div>
                  </div>

                  <div className="flex-1 text-left pt-16">
                    <h3 className="text-6xl md:text-[5.5rem] font-black text-white mb-10 tracking-tighter leading-none drop-shadow-md">
                      {sol.title}
                    </h3>
                    <p className="text-xl md:text-2xl text-slate-600/90 font-medium max-w-2xl mb-12 leading-relaxed">
                      We replace repetitive workflows with intelligent AI agents. From data entry to complex document processing, Sakhidev automation eliminates manual error.
                    </p>

                    <Link
                      href={`/solutions#${sol.id}`}
                      className="inline-flex items-center gap-4 bg-black text-white px-12 py-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.25em] group shadow-2xl hover:scale-105 transition-all"
                    >
                      <Code2 size={18} /> VIEW CASE STUDY
                    </Link>
                  </div>

                  {/* Icon Box Container (Nature Light) */}
                  <div className="w-full lg:w-[450px] aspect-square bg-white/20 backdrop-blur-3xl rounded-[3.5rem] border border-white/40 flex items-center justify-center p-10">
                    <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl transition-transform hover:rotate-12 duration-500">
                      <sol.icon size={48} className="text-blue-600" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Gap between strips is white due to bg-white on section and the margin/padding here */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}