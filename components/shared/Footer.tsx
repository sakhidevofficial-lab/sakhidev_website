import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-slate-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">

        {/* Brand Column */}
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="text-2xl font-bold text-white tracking-tighter">
            SAKHIDEV<span className="text-blue-500">.</span>
          </Link>
          <p className="mt-6 text-slate-400 text-sm leading-relaxed">
            Global AI transformation partner helping SMEs scale through intelligent automation.
          </p>
        </div>

        {/* Links Columns */}
        <div>
          <h4 className="text-white font-bold mb-6">Solutions</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link href="/solutions" className="hover:text-blue-500">AI Automation</Link></li>
            <li><Link href="/solutions" className="hover:text-blue-500">Predictive Analytics</Link></li>
            <li><Link href="/solutions" className="hover:text-blue-500">Custom AI Dev</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Tools</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link href="/tools/ai-assessment" className="hover:text-blue-500">AI Readiness Quiz</Link></li>
            <li><Link href="/tools/roi-calculator" className="hover:text-blue-500">ROI Calculator</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link href="/about" className="hover:text-blue-500">About Us</Link></li>
            <li><Link href="/case-studies" className="hover:text-blue-500">Case Studies</Link></li>
            <li><Link href="/security" className="hover:text-blue-500">Security</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-600">
        <p>© {new Date().getFullYear()} Sakhidev. All rights reserved.</p>
        <div className="flex gap-8 uppercase tracking-widest font-bold">
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}