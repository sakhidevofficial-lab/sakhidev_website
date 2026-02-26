"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Briefcase, Activity, Landmark, Factory, Truck, Globe, ArrowUpRight, X, Send, CheckCircle2 } from 'lucide-react';

const industrySegments = [
  { id: "retail", title: "Retail & E-commerce", icon: Briefcase, color: "from-blue-500", desc: "Revolutionizing modern trade through predictive inventory and hyper-personalized customer journey mapping." },
  { id: "healthcare", title: "Healthcare", icon: Activity, color: "from-emerald-500", desc: "Augmenting clinical precision with neural diagnostic tools and secure, automated record orchestration." },
  { id: "fintech", title: "FinTech", icon: Landmark, color: "from-amber-500", desc: "Deploying high-frequency algorithmic security layers and intelligent fraud detection frameworks." },
  { id: "manufacturing", title: "Manufacturing", icon: Factory, color: "from-purple-500", desc: "Enabling Industry 4.0 through IoT-driven predictive maintenance and autonomous shop-floor optimization." },
  { id: "logistics", title: "Logistics", icon: Truck, color: "from-cyan-500", desc: "Optimizing global supply chains with real-time route orchestration and automated warehouse management." },
  { id: "saas-industry", title: "Global SaaS", icon: Globe, color: "from-indigo-500", desc: "Accelerating software-as-a-service platforms with native AI layers and intelligent user-retention models." },
];

export default function IndustriesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState("");

  // NEW: Form Processing States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const openRequestModal = (industryTitle: string) => {
    setSelectedIndustry(industryTitle);
    setIsModalOpen(true);
    setIsSuccess(false); // Reset on new open
  };

  // FUNCTIONAL SUBMIT HANDLER
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API Latency (2 seconds)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Auto-close modal after 2.5 seconds to show success message
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSuccess(false);
    }, 2500);
  };

  return (
    <main className="bg-[#020617] min-h-screen pt-40 pb-20 selection:bg-blue-600/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-32">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
            Industries We <br /> <span className="text-blue-600">Empower.</span>
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed font-medium">
            Sakhidev bridge the gap between complex neural architectures and industry-specific
            operational excellence. We deliver scalable growth frameworks for global SMEs.
          </p>
        </div>

        {/* Industry Mapping */}
        <div className="space-y-48">
          {industrySegments.map((segment) => (
            <section
              key={segment.id}
              id={segment.id}
              className="scroll-mt-40 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
            >
              <div className="lg:col-span-7 space-y-8">
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${segment.color}/10 border border-white/5`}>
                    <segment.icon className="text-white" size={32} />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">{segment.title}</h2>
                </div>
                <p className="text-xl text-slate-400 leading-relaxed max-w-2xl">
                  {segment.desc} Our approach ensures that AI is not just an additive but a core driver of your {segment.title} infrastructure.
                </p>
                <div className="flex flex-wrap gap-6">
                  <button
                    onClick={() => openRequestModal(segment.title)}
                    className="px-8 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 active:scale-95"
                  >
                    Request Framework <ArrowUpRight size={16} />
                  </button>

                  <Link
                    href={`/roi-reports/${segment.id}`}
                    className="px-8 py-4 border border-white/10 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-white/5 transition-all text-center"
                  >
                    View ROI Report
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 aspect-square bg-slate-900/50 rounded-[60px] border border-white/5 relative overflow-hidden group shadow-2xl shadow-blue-900/10">
                <div className={`absolute inset-0 bg-gradient-to-br ${segment.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <segment.icon size={120} className="text-white/5 group-hover:scale-110 group-hover:text-white/10 transition-all duration-700" />
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* LEAD GENERATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020617]/95 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-[#0f172a] border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 md:p-12 relative shadow-2xl">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="mb-8">
              <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.3em] block mb-2">Sakhidev Intelligence</span>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Request {selectedIndustry} Framework</h3>
              <p className="text-slate-400 text-sm italic">Download our proprietary AI blueprint for your industry.</p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2 ml-1">Work Email</label>
                <input
                  required
                  type="email"
                  placeholder="name@company.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2 ml-1">Scale of Operations</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-blue-500 outline-none transition-all">
                  <option className="bg-slate-900">Startup / SME</option>
                  <option className="bg-slate-900">Enterprise</option>
                  <option className="bg-slate-900">Government / NGO</option>
                </select>
              </div>

              {/* DYNAMIC BUTTON LOGIC */}
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${isSuccess
                    ? "bg-emerald-600 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white active:scale-95 shadow-lg shadow-blue-500/20"
                  }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    Processing <span className="animate-pulse">...</span>
                  </span>
                ) : isSuccess ? (
                  <>Framework Sent! <CheckCircle2 size={18} /></>
                ) : (
                  <>Send Framework <Send size={16} /></>
                )}
              </button>

              <p className="text-[9px] text-center text-slate-600 uppercase tracking-widest font-bold">
                Privacy Guaranteed. We usually respond within 2 hours.
              </p>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}