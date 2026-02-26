import { Lock, FileSearch, ShieldAlert, Server } from 'lucide-react';

export default function SecurityPage() {
  const standards = [
    { title: "Data Encryption", desc: "AES-256 encryption for all data at rest and in transit.", icon: Lock },
    { title: "NDA-Friendly", desc: "Strict confidentiality protocols for all client projects.", icon: FileSearch },
    { title: "Ethical AI", desc: "Bias-free model development and transparent data usage.", icon: ShieldAlert },
    { title: "Secure Cloud", desc: "Deployment on ISO-certified cloud infrastructure (AWS/Azure).", icon: Server },
  ];

  return (
    <div className="bg-[#020617] min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Security & Compliance</h1>
        <p className="text-slate-400 max-w-2xl mx-auto mb-20 text-lg">
          Enterprise-grade security standards for your AI transformation journey.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {standards.map((s, i) => (
            <div key={i} className="flex gap-6 p-8 rounded-2xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 transition">
              <div className="bg-blue-600/10 p-4 rounded-xl h-fit">
                <s.icon className="w-8 h-8 text-blue-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t border-slate-800 pt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Need a custom Security Overview?</h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition">
            Request Security Documentation
          </button>
        </div>
      </div>
    </div>
  );
}