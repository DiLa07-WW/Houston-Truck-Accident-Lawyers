
import React from 'react';
import { TruckIcon } from './Icons';

const PracticeAreas: React.FC = () => {
  const areas = [
    "18-Wheeler Accidents",
    "FedEx & UPS Truck Wrecks",
    "Amazon Delivery Van Crashes",
    "Commercial Vehicle Accidents",
    "Jackknife Accidents",
    "Dump Truck Accidents",
    "Tow Truck Wrecks",
    "Fatal Truck Accidents"
  ];

  return (
    <section id="practice-areas" className="bg-slate-900 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            We Handle All Serious Injury Commercial Vehicle Accidents in Houston
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Our legal team has extensive experience fighting for victims of all types of commercial truck and vehicle collisions. If a negligent company or driver caused your injuries, we can help.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {areas.map((area, index) => (
            <div key={index} className="flex flex-col items-center text-center p-4">
              <TruckIcon className="w-12 h-12 text-red-500 mb-4" />
              <h3 className="font-semibold text-lg text-slate-200">{area}</h3>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
            <p className="text-lg text-slate-400">
                If you have been injured in any type of commercial vehicle accident,{' '}
                <a href="#form-container" className="text-red-500 font-bold underline hover:text-red-400 transition-colors">
                    call us for a free consultation
                </a>
                {' '}to see how we can help you fight for the compensation you deserve.
            </p>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
