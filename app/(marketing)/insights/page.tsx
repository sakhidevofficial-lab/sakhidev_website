import React from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const posts = [
  {
    title: "How AI is Reducing Operational Costs for SMEs in 2026",
    category: "Automation",
    date: "Feb 24, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Predictive Analytics: Moving from Reactive to Proactive",
    category: "Data Strategy",
    date: "Feb 18, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1551288049-bbbda546697a?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "The Sakhidev AI Transformation Framework Explained",
    category: "Methodology",
    date: "Feb 10, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
  }
];

export default function InsightsPage() {
  return (
    <div className="bg-[#020617] min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-black text-white mb-6 tracking-tighter text-left">Latest <span className="text-blue-500">Insights.</span></h1>
            <p className="text-lg text-slate-400">Expert guides and industry breakdowns on AI transformation for global businesses.</p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {["All", "Automation", "ROI", "SaaS", "Strategy"].map((cat) => (
              <button key={cat} className="px-5 py-2 rounded-full border border-slate-800 text-sm text-slate-400 hover:border-blue-500 transition-all whitespace-nowrap">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="relative h-64 w-full mb-6 overflow-hidden rounded-2xl">
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                  {post.category}
                </div>
              </div>
              <div className="flex items-center gap-4 text-slate-500 text-xs mb-4 font-semibold uppercase tracking-widest">
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-400 text-sm mb-6 line-clamp-2">Learn how our branded methodology is helping companies scale by identifying high-impact AI opportunities.</p>
              <div className="flex items-center text-blue-500 font-bold gap-2">
                Read Article <ArrowRight size={18} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}