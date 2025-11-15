
import React from 'react';
import LeadForm from './LeadForm';
import { ShieldCheckIcon, CurrencyDollarIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-slate-900 pt-16 pb-20 md:pt-24 md:pb-28">
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://placehold.co/1920x1080/0f172a/334155?text=Loading..."
          src="https://static.videezy.com/system/resources/previews/000/042/869/original/DSC_0135_1.mp4"
        />
        <div className="absolute inset-0 bg-slate-900/70"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-8 items-center">
          {/* Left Side: Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white leading-tight">
              INJURED IN A HOUSTON <span className="text-red-500">TRUCK ACCIDENT?</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0">
              You may be entitled to significant compensation. Get a 100% FREE, no-obligation case evaluation from a top-rated legal team.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-6">
              <div className="flex items-center gap-3">
                <ShieldCheckIcon className="w-8 h-8 text-red-500" />
                <span className="font-bold text-lg">No Win, No Fee</span>
              </div>
              <div className="flex items-center gap-3">
                <CurrencyDollarIcon className="w-8 h-8 text-red-500" />
                <span className="font-bold text-lg">Millions Recovered</span>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div id="form-container">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
