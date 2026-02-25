import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6">
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-zinc-950 to-zinc-950 -z-10" />

      <section className="max-w-4xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
            Sakhidev Portfolio
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
            Building high-performance web applications with Next.js,
            Tailwind CSS, and modern AI integrations.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-500 transition-colors rounded-full font-semibold shadow-lg shadow-blue-500/20">
            View Projects
          </button>
          <button className="px-8 py-3 border border-zinc-700 hover:bg-zinc-800 transition-colors rounded-full font-semibold">
            Contact Me
          </button>
        </div>

        {/* Feature Grid for testing components */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          {['Next.js 14', 'Tailwind CSS', 'TypeScript'].map((tech) => (
            <div key={tech} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
              <h3 className="font-medium text-blue-400">{tech}</h3>
              <p className="text-sm text-zinc-500 mt-1">Industry standard for modern web apps.</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 text-zinc-600 text-sm">
        © {new Date().getFullYear()} Sakhidev. Built with Next.js
      </footer>
    </main>
  );
}