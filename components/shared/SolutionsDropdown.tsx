"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Cpu, BarChart3, MessageSquare, ScanEye, Code2, Rocket } from 'lucide-react';

const solutions = [
  { name: "AI Process Automation", href: "/solutions#automation", icon: Cpu, desc: "Manual tasks ko intelligent workflows mein badlein." },
  { name: "Predictive Analytics", href: "/solutions#predictive", icon: BarChart3, desc: "Data se future trends aur ROI predict karein." },
  { name: "NLP & Conversational AI", href: "/solutions#nlp", icon: MessageSquare, desc: "Smart chatbots aur voice assistants." },
  { name: "Computer Vision", href: "/solutions#vision", icon: ScanEye, desc: "Visual data analysis aur image recognition." },
  { name: "Custom AI Development", href: "/solutions#custom", icon: Code2, desc: "Aapke business ke liye tailored AI solutions." },
  { name: "AI SaaS Development", href: "/solutions#saas", icon: Rocket, desc: "Scalable AI products for the global market." },
];

export default function SolutionsDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="flex items-center gap-1 hover:text-blue-500 transition-colors py-8">
        Solutions <ChevronDown size={16} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      <div className={`
        absolute top-[100%] left-[-150px] w-[600px] bg-[#020617] border border-white/10 rounded-3xl shadow-2xl p-6
        transition-all duration-300 origin-top
        ${isOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}
      `}>
        <div className="grid grid-cols-2 gap-4">
          {solutions.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all group/item"
            >
              <div className="bg-blue-600/10 p-2 rounded-lg group-hover/item:bg-blue-600 transition-colors">
                <item.icon size={20} className="text-blue-500 group-hover/item:text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm mb-1">{item.name}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button - Functional */}
        <div className="mt-6 pt-6 border-t border-white/5">
          <Link
            href="/solutions"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-sm transition-all"
          >
            View All Solutions
          </Link>
        </div>
      </div>
    </div>
  );
}