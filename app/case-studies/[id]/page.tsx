"use client";
import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, AlertCircle, Lightbulb, TrendingUp, ShieldCheck } from 'lucide-react';

// Unified Data Source for all 6 Solutions
const caseStudyContent: Record<string, any> = {
  "automation": {
    title: "AI Process Automation",
    client: "Global Logistics SME",
    problem: "Manual document verification was taking 48 hours per shipment, leading to massive backlogs and frequent human error in data entry across 15 global warehouses.",
    solution: "We implemented a proprietary OCR + LLM pipeline that automatically extracts data from shipping manifests and validates it against international customs regulations in real-time.",
    roi: "60% Reduction in operational costs and 95% faster processing time, saving approximately $2M annually.",
    tech: ["Python", "Tesseract", "OpenAI API", "FastAPI"]
  },
  "predictive": {
    title: "Predictive Analytics",
    client: "FinTech Solutions",
    problem: "Inconsistent market predictions and data silos were leading to a 15% loss in potential investment returns for their high-net-worth clients.",
    solution: "Developed a custom Time-Series forecasting model using historical market data and sentiment analysis to predict asset trends with 90% accuracy.",
    roi: "22% increase in annual returns for clients and 100% automated reporting infrastructure.",
    tech: ["PyTorch", "AWS SageMaker", "SQL", "Scikit-Learn"]
  },
  "nlp": {
    title: "NLP & Conversational AI",
    client: "Global SaaS Support",
    problem: "Customer support teams were overwhelmed with 5,000+ repetitive queries daily, leading to high employee churn and average response times exceeding 6 hours.",
    solution: "Deployed a RAG-based (Retrieval-Augmented Generation) AI agent using LangChain that understands complex product documentation and resolves 80% of issues autonomously.",
    roi: "80% reduction in support tickets and achieved 24/7 instant response coverage globally.",
    tech: ["LangChain", "OpenAI GPT-4", "Pinecone", "Next.js"]
  },
  "vision": {
    title: "Computer Vision",
    client: "Smart Manufacturing Plant",
    problem: "Manual quality inspection on the assembly line was failing to detect 12% of structural defects, causing expensive product recalls and brand damage.",
    solution: "Integrated a real-time YOLOv8 object detection system with industrial cameras to identify microscopic defects on high-speed production lines.",
    roi: "Zero product recalls since deployment and a 100% improvement in inspection precision.",
    tech: ["YOLOv8", "OpenCV", "PyTorch", "NVIDIA Jetson"]
  },
  "custom": {
    title: "Custom AI Development",
    client: "EduTech Innovation",
    problem: "One-size-fits-all learning paths resulted in low student engagement and a 40% drop-off rate mid-course.",
    solution: "Built a bespoke recommendation engine that analyzes student performance patterns and tailors learning materials dynamically in real-time.",
    roi: "45% increase in course completion rates and a significant boost in monthly recurring revenue.",
    tech: ["TensorFlow", "Node.js", "PostgreSQL", "Google Vertex AI"]
  },
  "saas": {
    title: "AI SaaS Development",
    client: "Digital Marketing Agency",
    problem: "Marketing teams were spending 25+ hours weekly on manual SEO research and blog drafting, limiting their ability to scale client accounts.",
    solution: "Engineered an AI-native Content SaaS that automates keyword clustering and generates high-ranking articles using fine-tuned Llama 3 models.",
    roi: "75% reduction in content creation time and launched as a standalone revenue-generating product.",
    tech: ["Next.js", "Llama 3", "Vercel", "Stripe API"]
  }
};

export default function CaseStudyDetail() {
  const params = useParams();
  const id = params?.id as string;
  const data = caseStudyContent[id];

  if (!data) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center text-white p-6 text-center">
        <h1 className="text-4xl font-black mb-4 tracking-tighter">CASE STUDY NOT FOUND</h1>
        <p className="text-slate-400 mb-8">The requested project documentation is not available.</p>
        <Link href="/solutions" className="px-8 py-3 bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-all">
          Back to Solutions
        </Link>
      </div>
    );
  }

  return (
    <main className="bg-[#020617] min-h-screen pt-32 pb-32 selection:bg-blue-600/30">
      <div className="max-w-4xl mx-auto px-6">

        <Link href="/solutions" className="flex items-center gap-2 text-slate-500 hover:text-blue-500 transition-all mb-16 font-bold text-xs uppercase tracking-widest group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Solutions
        </Link>

        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-none">
            {data.title}
          </h1>
          <div className="flex items-center gap-3 text-slate-400">
            <ShieldCheck className="text-blue-500" size={18} />
            <p className="text-sm font-bold uppercase tracking-widest">Client: {data.client}</p>
          </div>
        </div>

        <div className="space-y-12">
          {/* THE PROBLEM */}
          <section className="bg-slate-900/40 p-8 md:p-12 rounded-[2.5rem] border border-white/5">
            <div className="flex items-center gap-3 mb-6 text-red-500">
              <AlertCircle size={24} />
              <h2 className="text-2xl font-black uppercase tracking-tighter italic">The Problem</h2>
            </div>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed italic">"{data.problem}"</p>
          </section>

          {/* THE SOLUTION */}
          <section className="bg-slate-900/40 p-8 md:p-12 rounded-[2.5rem] border border-white/5">
            <div className="flex items-center gap-3 mb-6 text-blue-500">
              <Lightbulb size={24} />
              <h2 className="text-2xl font-black uppercase tracking-tighter italic">The Sakhidev Solution</h2>
            </div>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed">{data.solution}</p>
          </section>

          {/* ROI SECTION */}
          <section className="bg-blue-600 p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-blue-600/20">
            <div className="flex items-center gap-3 mb-6 text-white">
              <TrendingUp size={24} />
              <h2 className="text-2xl font-black uppercase tracking-tighter italic">Business ROI</h2>
            </div>
            <p className="text-white text-xl md:text-3xl font-black leading-tight tracking-tight">{data.roi}</p>
          </section>

          {/* TECH STACK */}
          <div className="pt-10">
            <h3 className="text-white font-black text-xs uppercase tracking-[0.4em] mb-6 opacity-50">Stack Infrastructure</h3>
            <div className="flex flex-wrap gap-3">
              {data.tech.map((t: string) => (
                <span key={t} className="px-5 py-2 bg-slate-900 border border-white/10 rounded-xl text-slate-400 text-xs font-bold uppercase tracking-widest">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}