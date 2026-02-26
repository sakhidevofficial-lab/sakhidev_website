import Hero from "@/components/sections/Hero";
import Industries from "@/components/sections/Industries";
import Solutions from "@/components/sections/Solutions";
import Link from "next/link";

export default function HomePage() {
  return (
    // Pure White background for the entire page container
    <div className="flex flex-col bg-white selection:bg-blue-600/30">

      {/* Step 1: Nature Hero (Iska apna nature background hai) */}
      <Hero />

      {/* Step 2: Solutions (Ab ye lazmi white nazar aayega) */}
      <Solutions />

      {/* Step 3: Industries (Isay bhi hum white update karenge) */}
      <Industries />

      {/* Final CTA Section - Keep it Dark for High-End Contrast at the end */}
      <section className="py-32 bg-[#020617] relative overflow-hidden">
        {/* Architectural Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full z-0"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-none uppercase">
            Ready to <span className="text-blue-500 italic">Transform?</span>
          </h2>

          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-12 font-light">
            Stop managing manual chaos. Scale your SME operations with Sakhidev’s
            enterprise-grade AI frameworks today.
          </p>

          <div className="flex flex-col items-center justify-center">
            <Link
              href="/contact"
              className="w-full md:w-auto px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-black text-xs md:text-sm uppercase tracking-[0.2em] transition-all shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:-translate-y-1 active:scale-95 text-center"
            >
              Book Strategy Call
            </Link>

            <span className="mt-6 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              Average Response Time: 2 Hours
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}