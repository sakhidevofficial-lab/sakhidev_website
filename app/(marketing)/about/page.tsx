import React from 'react';
import { Target, Eye, Users, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { title: "Vision", desc: "Empowering SMEs to compete at a global scale through AI.", icon: Eye },
    { title: "Mission", desc: "To automate manual chaos and turn data into growth.", icon: Target },
    { title: "Leadership", desc: "Strategic AI experts focused on business ROI.", icon: Users },
    { title: "Philosophy", desc: "Secure, ethical, and scalable AI infrastructure.", icon: ShieldCheck },
  ];

  return (
    <div className="bg-[#020617] min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-20">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
            We are your <br />
            <span className="text-blue-500">AI Strategy Partner.</span>
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed">
            Sakhidev isn't just a development agency. We are a global AI transformation
            partner helping SMEs unlock scalable growth through intelligent automation.
          </p>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div key={i} className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30">
              <v.icon className="w-10 h-10 text-blue-500 mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">{v.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Development Philosophy Section */}
        <div className="mt-32 p-12 rounded-3xl bg-gradient-to-br from-blue-600/20 to-transparent border border-blue-500/20">
          <h2 className="text-3xl font-bold text-white mb-6">Our Development Philosophy</h2>
          <p className="text-slate-300 max-w-4xl text-lg leading-relaxed">
            Humara process transparency aur measurable results par mabni hai. Hum off-the-shelf tools
            nahi bechte, balki custom AI systems banate hain jo aapke business workflow mein
            seamlessly fit hote hain.
          </p>
        </div>
      </div>
    </div>
  );
}