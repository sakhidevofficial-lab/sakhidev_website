"use client";
import React, { useState, useEffect } from 'react';
import ReactLink from 'next/link';
import { ChevronDown, ArrowRight, Menu, X, Cpu, BarChart3, MessageSquare, ScanEye, Code2, Rocket, Briefcase, Activity, Landmark, Factory, Truck, Globe } from 'lucide-react';

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const solutions = [
    { name: "AI Process Automation", href: "/solutions#automation", icon: Cpu },
    { name: "Predictive Analytics", href: "/solutions#predictive", icon: BarChart3 },
    { name: "NLP & Conversational AI", href: "/solutions#nlp", icon: MessageSquare },
    { name: "Computer Vision", href: "/solutions#vision", icon: ScanEye },
    { name: "Custom AI Development", href: "/solutions#custom", icon: Code2 },
    { name: "AI SaaS Development", href: "/solutions#saas", icon: Rocket },
  ];

  const industries = [
    { name: "Retail & E-commerce", href: "/industries#retail", icon: Briefcase },
    { name: "Healthcare", href: "/industries#healthcare", icon: Activity },
    { name: "FinTech", href: "/industries#fintech", icon: Landmark },
    { name: "Manufacturing", icon: Factory, href: "/industries#manufacturing" },
    { name: "Logistics", href: "/industries#logistics", icon: Truck },
    { name: "SaaS", href: "/industries#saas-industry", icon: Globe },
  ];

  const handleClose = () => setActiveDropdown(null);

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-700 ease-in-out ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-10'
      }`}>
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">

        {/* Branding - Valence Style */}
        <ReactLink href="/" className={`text-2xl font-black tracking-[-0.05em] transition-colors duration-500 ${scrolled ? 'text-slate-900' : 'text-white'
          }`}>
          SAKHIDEV<span className="text-blue-600">.</span>
        </ReactLink>

        {/* Desktop Navigation - Premium Spatial Layout */}
        <div className={`hidden lg:flex items-center gap-12 text-[10px] font-black uppercase tracking-[0.25em] transition-colors duration-500 ${scrolled ? 'text-slate-600' : 'text-white/80'
          }`}>

          {/* SOLUTIONS DROPDOWN */}
          <div className="relative group flex items-center h-full"
            onMouseEnter={() => setActiveDropdown('solutions')}
            onMouseLeave={handleClose}>
            <button className="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-default nav-link">
              Solutions <ChevronDown size={11} className={`transition-transform duration-300 ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`absolute top-full left-1/2 -translate-x-1/2 w-[300px] bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl p-8 transition-all duration-500 ${activeDropdown === 'solutions' ? 'opacity-100 visible translate-y-6' : 'opacity-0 invisible translate-y-10'
              }`}>
              <div className="space-y-2">
                {solutions.map((s, i) => (
                  <ReactLink key={i} href={s.href} onClick={handleClose} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 text-slate-900 transition-all group/item">
                    <s.icon size={18} className="text-blue-600 group-hover/item:scale-110 transition-transform" />
                    <span className="normal-case tracking-tight font-bold text-[14px]">{s.name}</span>
                  </ReactLink>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-50">
                <ReactLink href="/solutions" onClick={handleClose} className="flex items-center justify-between w-full py-4 px-6 bg-black text-white rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase hover:bg-slate-900 transition-all group/btn">
                  View All Solutions <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </ReactLink>
              </div>
            </div>
          </div>

          {/* INDUSTRIES DROPDOWN */}
          <div className="relative group flex items-center h-full"
            onMouseEnter={() => setActiveDropdown('industries')}
            onMouseLeave={handleClose}>
            <button className="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-default nav-link">
              Industries <ChevronDown size={11} className={`transition-transform duration-300 ${activeDropdown === 'industries' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`absolute top-full left-1/2 -translate-x-1/2 w-[300px] bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl p-8 transition-all duration-500 ${activeDropdown === 'industries' ? 'opacity-100 visible translate-y-6' : 'opacity-0 invisible translate-y-10'
              }`}>
              <div className="space-y-2">
                {industries.map((ind, i) => (
                  <ReactLink key={i} href={ind.href} onClick={handleClose} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 text-slate-900 transition-all group/item">
                    <ind.icon size={18} className="text-blue-600 group-hover/item:scale-110 transition-transform" />
                    <span className="normal-case tracking-tight font-bold text-[14px]">{ind.name}</span>
                  </ReactLink>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-50">
                <ReactLink href="/industries" onClick={handleClose} className="flex items-center justify-between w-full py-4 px-6 bg-black text-white rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase hover:bg-slate-900 transition-all group/btn">
                  View All Industries <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </ReactLink>
              </div>
            </div>
          </div>

          <ReactLink href="/case-studies" className="nav-link">Case Studies</ReactLink>
          <ReactLink href="/about" className="nav-link">About Us</ReactLink>
          <ReactLink href="/contact" className="nav-link">Contact</ReactLink>
        </div>

        {/* Action Center */}
        <div className="flex items-center gap-6">
          <ReactLink href="/contact" className={`px-10 py-4 rounded-full text-[10px] font-black tracking-[0.25em] uppercase transition-all shadow-2xl hover:-translate-y-1 active:scale-95 flex items-center gap-3 ${scrolled ? 'bg-black text-white shadow-black/10' : 'bg-white text-slate-900 shadow-black/20'
            }`}>
            Book Call <ArrowRight size={14} />
          </ReactLink>

          {/* Mobile Toggle */}
          <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className={scrolled ? 'text-slate-900' : 'text-white'} /> : <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />}
          </button>
        </div>
      </div>
    </nav>
  );
}