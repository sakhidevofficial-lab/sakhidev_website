"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Briefcase, Activity, Landmark, Factory, Truck, Globe, ArrowUpRight } from 'lucide-react';

const industries = [
  { id: "retail", name: "Retail & E-commerce", icon: Briefcase, color: "blue", desc: "AI-driven demand forecasting & personalized shopping experiences." },
  { id: "healthcare", name: "Healthcare", icon: Activity, color: "emerald", desc: "Predictive diagnostics and automated patient record management." },
  { id: "fintech", name: "FinTech", icon: Landmark, color: "amber", desc: "Fraud detection and intelligent algorithmic trading systems." },
  { id: "manufacturing", name: "Manufacturing", icon: Factory, color: "purple", desc: "Predictive maintenance and shop-floor supply chain optimization." },
  { id: "logistics", name: "Logistics", icon: Truck, color: "cyan", desc: "Route orchestration and autonomous warehouse management." },
  { id: "saas-industry", name: "Global SaaS", icon: Globe, color: "indigo", desc: "Integrating native AI layers into existing cloud applications." },
];

export default function Industries() {
  return (
    <section id="industries" className="py-32 bg-white transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            Domain Expertise
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-none">
            Industries We <br /> <span className="text-blue-600 italic">Empower.</span>
          </h2>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">
            Sakhidev bridges the gap between complex neural architectures and industry-specific operational excellence.
          </p>
        </div>

        {/* Industry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group p-10 rounded-[3rem] border border-slate-100 bg-white hover:border-blue-500/30 transition-all duration-500 relative overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/10"
            >
              {/* Background Accent Glow */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-600/5 rounded-full blur-3xl group-hover:bg-blue-600/10 transition-all"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 border border-slate-100">
                  <item.icon size={28} className="text-blue-600 group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase italic">{item.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-10 font-medium">{item.desc}</p>

                <Link
                  href={`/industries#${item.id}`}
                  className="inline-flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-[0.2em] group/link"
                >
                  Explore Solutions
                  <ArrowUpRight size={14} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}