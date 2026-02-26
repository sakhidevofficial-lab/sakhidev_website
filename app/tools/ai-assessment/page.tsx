"use client";
import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';

const steps = [
  { q: "Do you have a centralized data strategy?", options: ["Yes, fully", "Partially", "No, it's scattered"] },
  { q: "How much of your daily operations are manual?", options: ["More than 70%", "About 40-50%", "Less than 20%"] },
  { q: "What is your primary goal for AI?", options: ["Cost Reduction", "Scaling Revenue", "Customer Experience"] },
];

export default function AIAssessment() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
    else setCompleted(true);
  };

  if (completed) return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-6">
      <div className="max-w-md w-full text-center bg-slate-900/50 p-10 rounded-3xl border border-blue-500/30">
        <CheckCircle2 className="w-16 h-16 text-blue-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-white mb-4">Assessment Complete!</h2>
        <p className="text-slate-400 mb-8">Your AI Readiness Score is 78/100. Let's discuss your roadmap.</p>
        <button className="w-full bg-blue-600 p-4 rounded-xl font-bold text-white">Book Your Strategy Call</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] pt-32 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            <span className="text-blue-500 font-bold text-sm uppercase">Step {currentStep + 1} of {steps.length}</span>
            <span className="text-slate-500 text-sm">AI Readiness Quiz</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full">
            <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}></div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-white mb-10">{steps[currentStep].q}</h2>

        <div className="space-y-4">
          {steps[currentStep].options.map((opt, i) => (
            <button key={i} onClick={handleNext} className="w-full p-6 text-left rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-blue-500/50 hover:bg-slate-900 transition-all text-slate-300 font-medium flex justify-between items-center group">
              {opt}
              <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}