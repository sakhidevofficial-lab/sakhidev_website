"use client";
import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, DollarSign, Clock, Zap, BarChart3, Factory, Truck, Globe } from 'lucide-react';

// Unified Data Source for all Industries
const roiReports: Record<string, any> = {
  "retail": {
    title: "Retail & E-commerce",
    impact: "35% Average Margin Increase",
    stats: [
      { label: "Revenue Lift", val: "+24%", icon: TrendingUp },
      { label: "Inventory Savings", val: "$420k/yr", icon: DollarSign },
      { label: "Order Accuracy", val: "99.2%", icon: Zap }
    ],
    analysis: "By implementing neural demand forecasting, our clients eliminated overstocking by 30% and hyper-personalized the customer journey."
  },
  "healthcare": {
    title: "Healthcare Systems",
    impact: "50% Reduction in Admin Overhead",
    stats: [
      { label: "Record Automation", val: "100%", icon: Zap },
      { label: "Staff Efficiency", val: "+45%", icon: Clock },
      { label: "Cost Per Patient", val: "-18%", icon: DollarSign }
    ],
    analysis: "Our automated record orchestration systems allow clinical staff to focus on patients while neural tools handle data processing with zero human error."
  },
  "fintech": {
    title: "Financial Technology",
    impact: "92% Fraud Detection Accuracy",
    stats: [
      { label: "Security Uptime", val: "99.99%", icon: Zap },
      { label: "Loss Prevention", val: "$1.2M", icon: DollarSign },
      { label: "Speed to Market", val: "3x Faster", icon: TrendingUp }
    ],
    analysis: "High-frequency algorithmic security layers ensure that transactions are validated in milliseconds, preventing multi-million dollar fraud attempts autonomously."
  },
  "manufacturing": {
    title: "Smart Manufacturing",
    impact: "28% Increase in OEE",
    stats: [
      { label: "Downtime Reduced", val: "40%", icon: Clock },
      { label: "Maintenance Cost", val: "-22%", icon: DollarSign },
      { label: "Quality Yield", val: "99.8%", icon: Zap }
    ],
    analysis: "Industry 4.0 integration enabled predictive maintenance, allowing the shop floor to fix machines before they broke down, saving millions in lost production time."
  },
  "logistics": {
    title: "Global Logistics",
    impact: "15% Fuel & Route Optimization",
    stats: [
      { label: "Delivery Speed", val: "+30%", icon: Zap },
      { label: "Operational Cost", val: "-20%", icon: DollarSign },
      { label: "Route Efficiency", val: "95%", icon: TrendingUp }
    ],
    analysis: "AI-driven route orchestration analyzed real-time traffic and weather data to provide the most efficient paths, reducing carbon footprint and fuel costs simultaneously."
  },
  "saas-industry": {
    title: "Global SaaS",
    impact: "40% Churn Reduction",
    stats: [
      { label: "User Retention", val: "+25%", icon: TrendingUp },
      { label: "LTV of Customer", val: "+35%", icon: DollarSign },
      { label: "Feature Adoption", val: "2x Higher", icon: Zap }
    ],
    analysis: "Embedded AI layers personalized the user experience based on behavior patterns, leading to higher engagement and significantly lower subscription cancellations."
  }
};

export default function ROIReportPage() {
  const params = useParams();
  const id = params?.id as string;
  const report = roiReports[id];

  if (!report) {
    return (
      <div className="bg-[#020617] min-h-screen flex flex-col items-center justify-center text-white p-6">
        <h1 className="text-3xl font-black mb-4">Report Not Found</h1>
        <p className="text-slate-400 mb-8 uppercase tracking-widest text-xs">The requested industry analysis is not available.</p>
        <Link href="/industries" className="px-8 py-3 bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-all">
          Back to Industries
        </Link>
      </div>
    );
  }

  return (
    <main className="bg-[#020617] min-h-screen pt-32 pb-20 px-6 selection:bg-blue-600/30">
      <div className="max-w-4xl mx-auto">
        <Link href="/industries" className="flex items-center gap-2 text-slate-500 hover:text-white transition-all mb-12 font-bold text-xs uppercase tracking-widest group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Industries
        </Link>

        <div className="mb-20">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-600/10 text-blue-500 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
            ROI Analysis 2026
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-none">
            {report.title} <br /><span className="text-blue-600">Impact.</span>
          </h1>
          <p className="text-2xl text-slate-400 font-bold tracking-tight">{report.impact}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {report.stats.map((stat: any, i: number) => (
            <div key={i} className="bg-slate-900/40 p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/20 transition-all group/card">
              <stat.icon className="text-blue-500 mb-6 group-hover/card:scale-110 transition-transform" size={28} />
              <div className="text-4xl font-black text-white mb-2 tracking-tighter">{stat.val}</div>
              <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Executive Breakdown */}
        <section className="bg-blue-600/5 p-12 rounded-[3.5rem] border border-blue-500/10 shadow-2xl shadow-blue-900/10">
          <div className="flex items-center gap-4 mb-8 text-white">
            <BarChart3 size={32} />
            <h2 className="text-3xl font-black uppercase tracking-tighter">Strategic Analysis</h2>
          </div>
          <p className="text-slate-300 text-xl leading-relaxed italic font-medium">
            "{report.analysis}"
          </p>
        </section>
      </div>
    </main>
  );
}