
import React from 'react';
import { PlusCircleIcon, DocumentTextIcon, HandRaisedIcon } from './Icons';

const WhatToDoSection: React.FC = () => {
  const steps = [
    {
      step: 1,
      title: "Seek Medical Help",
      description: "Your health is the top priority. See a doctor immediately, even if you feel fine. Some serious injuries may not show symptoms right away, and this creates an official record of your injuries.",
      icon: <PlusCircleIcon className="w-12 h-12 text-white" />
    },
    {
      step: 2,
      title: "Document Everything",
      description: "If you are able, take photos of the accident scene, vehicle damage, your injuries, and get contact information from any witnesses. Keep all medical records and receipts.",
      icon: <DocumentTextIcon className="w-12 h-12 text-white" />
    },
    {
      step: 3,
      title: "Do NOT Talk to Insurers",
      description: "The trucking company's insurance adjuster is not on your side. They will often ask for a recorded statement to find reasons to deny your claim. Do not sign anything or give a statement without speaking to a Houston truck accident lawyer first.",
      icon: <HandRaisedIcon className="w-12 h-12 text-white" />
    },
  ];

  return (
    <section className="bg-slate-800 py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">What To Do After A Truck Accident</h2>
          <p className="mt-4 text-lg text-slate-300">
            The steps you take immediately following a collision are critical for your health and your potential legal claim.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item) => (
            <div key={item.step} className="bg-slate-900 p-8 rounded-lg border border-slate-700">
              <div className="flex items-center gap-4">
                <div className="bg-red-600 p-3 rounded-full">
                  {item.icon}
                </div>
                <div>
                  <div className="text-sm font-bold text-red-400">STEP {item.step}</div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
              </div>
              <p className="mt-4 text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatToDoSection;