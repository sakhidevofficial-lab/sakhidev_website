import React from 'react';

const cases = [
  {
    client: "Global Logistics Hub",
    challenge: "Manual route planning taking 20+ hours weekly.",
    solution: "Custom ML-based optimization engine.",
    result: "40% fuel cost reduction",
    tech: ["Python", "TensorFlow", "FastAPI"]
  },
  {
    client: "FinTech Scaleup",
    challenge: "High fraud rates in cross-border payments.",
    solution: "Real-time anomaly detection system.",
    result: "99.2% fraud detection accuracy",
    tech: ["PyTorch", "AWS", "Next.js"]
  }
];

export default function CaseStudies() {
  return (
    <div className="bg-[#020617] min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-black text-white mb-16 tracking-tighter">Measurable <span className="text-blue-500">ROI.</span></h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {cases.map((c, i) => (
            <div key={i} className="group p-1 rounded-3xl bg-gradient-to-b from-slate-800 to-transparent hover:from-blue-500/50 transition-all">
              <div className="bg-slate-950 p-8 rounded-[calc(1.5rem-1px)] h-full">
                <h3 className="text-2xl font-bold text-white mb-6">{c.client}</h3>
                <div className="space-y-4 mb-8">
                  <p className="text-sm text-slate-400"><span className="text-blue-400 font-bold uppercase text-[10px] block mb-1">Challenge</span> {c.challenge}</p>
                  <p className="text-sm text-slate-400"><span className="text-blue-400 font-bold uppercase text-[10px] block mb-1">Solution</span> {c.solution}</p>
                </div>
                <div className="bg-blue-600/10 p-4 rounded-xl mb-8 border border-blue-500/20">
                  <p className="text-blue-400 font-black text-xl">{c.result}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.tech.map(t => <span key={t} className="px-3 py-1 bg-slate-800 text-slate-400 text-xs rounded-full">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}