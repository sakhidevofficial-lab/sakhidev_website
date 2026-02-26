import React from 'react';
import Link from 'next/link';
import { Cpu, BarChart3, MessageSquare, ScanEye, Code2, Rocket, FileText } from 'lucide-react';

const solutionsData = [
  {
    id: "automation",
    title: "AI Process Automation",
    icon: Cpu,
    impact: "60% Reduction in Operational Costs",
    desc: "We replace repetitive workflows with intelligent AI agents. From data entry to complex document processing, Sakhidev automation eliminates manual error."
  },
  {
    id: "predictive",
    title: "Predictive Analytics",
    icon: BarChart3,
    impact: "90% Forecasting Accuracy",
    desc: "Using historical data, we build models that predict market trends and customer behavior, allowing you to make proactive business decisions."
  },
  {
    id: "nlp",
    title: "NLP & Conversational AI",
    icon: MessageSquare,
    impact: "24/7 Intelligent Support",
    desc: "Next-gen LLMs and chatbots that understand context. Our NLP systems provide multilingual support and significantly enhance customer satisfaction."
  },
  {
    id: "vision",
    title: "Computer Vision",
    icon: ScanEye,
    impact: "Real-time Visual Intelligence",
    desc: "Object detection, facial recognition, and quality inspection systems that outperform human-level precision in manufacturing and security sectors."
  },
  {
    id: "custom",
    title: "Custom AI Development",
    icon: Code2,
    impact: "Tailored for Your Unique Infrastructure",
    desc: "Every business is unique. We design and deploy proprietary AI models from scratch that integrate seamlessly with your existing tech stack."
  },
  {
    id: "saas",
    title: "AI SaaS Development",
    icon: Rocket,
    impact: "Scalable Global AI Products",
    desc: "We help SMEs launch their own AI products. From architecture to deployment, we prioritize global scalability and robust security."
  },
];

export default function SolutionsPage() {
  return (
    <main className="bg-[#020617] min-h-screen pt-32 pb-32 selection:bg-blue-600/30">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header Section */}
        <div className="text-center mb-32">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
            Strategic <span className="text-blue-500">AI Solutions</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Sakhidev helps SMEs scale efficiently through intelligent AI automation,
            predictive systems, and custom AI infrastructure.
          </p>
        </div>

        {/* Dynamic Solutions Sections */}
        <div className="space-y-40">
          {solutionsData.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-32 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                {/* Visual Side Indicator */}
                <div className="lg:col-span-1 flex flex-col items-center">
                  <div className="bg-blue-600/10 p-4 rounded-2xl border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                    <s.icon size={32} className="text-blue-500 group-hover:text-white" />
                  </div>
                  <div className="w-[2px] h-full bg-gradient-to-b from-blue-600/50 to-transparent mt-4 hidden lg:block"></div>
                </div>

                {/* Content Side */}
                <div className="lg:col-span-11 bg-slate-900/20 p-8 md:p-12 rounded-[40px] border border-white/5 hover:border-blue-500/30 transition-all duration-500">
                  <div className="inline-block px-4 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
                    Business Impact: {s.impact}
                  </div>

                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                    {s.title}
                  </h2>

                  <p className="text-slate-400 text-lg md:text-xl max-w-4xl leading-relaxed mb-10">
                    {s.desc}
                  </p>

                  <div className="flex flex-wrap gap-4">
                    {/* The s.id is forced to lowercase to match the keys in your case study detail page */}
                    <Link
                      href={`/case-studies/${s.id.toLowerCase()}`}
                      className="group flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-blue-600 border border-white/10 hover:border-blue-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-black/20"
                    >
                      <FileText size={18} className="text-blue-500 group-hover:text-white transition-colors" />
                      View Case Study
                    </Link>
                  </div>
                </div>

              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}