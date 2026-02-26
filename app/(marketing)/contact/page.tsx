"use client";
import React, { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const res = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (res.ok) setStatus('success');
    else setStatus('error');
  }

  return (
    <div className="bg-[#020617] min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto bg-slate-900/30 p-10 rounded-3xl border border-slate-800">
        <h2 className="text-3xl font-bold mb-8">Get Started with Sakhidev</h2>

        {status === 'success' ? (
          <div className="p-6 bg-green-500/10 border border-green-500/50 rounded-xl text-green-400">
            Thanks! We'll reach out to you within 24 hours.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input name="name" required placeholder="Full Name" className="bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              <input name="email" type="email" required placeholder="Work Email" className="bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <select name="companySize" className="w-full bg-slate-800 p-4 rounded-xl outline-none">
              <option value="1-10">1-10 Employees</option>
              <option value="11-50">11-50 Employees</option>
              <option value="51+">50+ Employees</option>
            </select>
            <textarea name="message" required placeholder="Project Details" rows={4} className="w-full bg-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"></textarea>

            <button
              disabled={status === 'loading'}
              className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold transition disabled:opacity-50"
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}