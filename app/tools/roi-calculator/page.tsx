"use client";
import React, { useState } from 'react';

export default function ROICalculator() {
  const [employees, setEmployees] = useState(10);
  const [hours, setHours] = useState(5);
  const [salary, setSalary] = useState(30);

  const annualSavings = (employees * hours * 52 * salary) * 0.4; // Assuming 40% efficiency gain

  return (
    <div className="bg-[#020617] min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">AI ROI Calculator</h1>
        <p className="text-slate-400 mb-12">See how much Sakhidev Automation can save your business annually.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-slate-900/30 p-10 rounded-3xl border border-slate-800">
          <div className="space-y-8 text-left">
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-bold uppercase tracking-wider">Employees Involved</label>
              <input type="range" min="1" max="100" value={employees} onChange={(e) => setEmployees(parseInt(e.target.value))} className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500" />
              <p className="text-white mt-2 font-bold">{employees} Employees</p>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-bold uppercase tracking-wider">Manual Hours / Week (Per Employee)</label>
              <input type="range" min="1" max="40" value={hours} onChange={(e) => setHours(parseInt(e.target.value))} className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500" />
              <p className="text-white mt-2 font-bold">{hours} Hours</p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center bg-blue-600/10 rounded-2xl p-8 border border-blue-500/20">
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Estimated Annual Savings</p>
            <h2 className="text-5xl font-black text-blue-400">${annualSavings.toLocaleString()}</h2>
            <p className="text-slate-500 text-xs mt-4 italic">*Based on 40% efficiency improvement</p>
            <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition w-full">Get Detailed Report</button>
          </div>
        </div>
      </div>
    </div>
  );
}