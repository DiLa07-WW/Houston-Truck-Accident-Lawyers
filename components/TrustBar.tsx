
import React from 'react';
import { PhoneIcon, CashIcon, ScaleIcon } from './Icons';

const TrustBar: React.FC = () => {
  const stats = [
    { icon: <PhoneIcon className="w-10 h-10 text-red-500" />, text: "24/7 Free Consultations" },
    { icon: <CashIcon className="w-10 h-10 text-red-500" />, text: "$500M+ Recovered" },
    { icon: <ScaleIcon className="w-10 h-10 text-red-500" />, text: "No Fee Unless We Win" },
  ];

  return (
    <section className="bg-slate-800 py-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center gap-3">
              {stat.icon}
              <p className="text-lg font-semibold text-slate-200">{stat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
