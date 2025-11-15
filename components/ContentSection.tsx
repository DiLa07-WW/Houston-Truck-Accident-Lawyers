
import React from 'react';

const ContentSection: React.FC = () => {
  return (
    <section className="bg-white text-slate-800 py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Why Houston Truck Wreck Cases Are So Complex</h2>
            <p className="mt-4 text-lg text-slate-600">
              Unlike a standard car crash, a commercial vehicle accident involves a labyrinth of federal laws, powerful corporate defendants, and critical evidence that can vanish quickly. An experienced Houston truck wreck lawyer knows how to navigate this complexity to protect your rights.
            </p>
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-blue-800">Strict Federal Regulations</h3>
                <p className="mt-2 text-slate-600">The Federal Motor Carrier Safety Administration (FMCSA) imposes strict rules on the trucking industry, covering everything from driver hours-of-service to vehicle maintenance and cargo securement. Proving a violation of these federal statutes is often the key to establishing negligence in a Houston truck accident claim.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-800">Aggressive Insurance Companies</h3>
                <p className="mt-2 text-slate-600">Commercial trucks are backed by multi-million dollar insurance policies, and their providers employ rapid-response teams and aggressive attorneys whose sole job is to minimize or deny your claim. You need a powerful advocate to level the playing field.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-800">Multiple Liable Parties</h3>
                <p className="mt-2 text-slate-600">Liability rarely stops with the driver. It can extend to the trucking company, the owner of the trailer, the cargo loader, the maintenance provider, a parts manufacturer, or even a freight broker. Identifying every potential defendant is crucial for securing maximum compensation.</p>
              </div>
               <div>
                <h3 className="text-xl font-bold text-blue-800">Critical "Black Box" Data</h3>
                <p className="mt-2 text-slate-600">Commercial trucks are equipped with an Electronic Control Module (ECM) or "black box" that records vital data like speed, braking, and engine hours. This evidence is crucial but can be legally destroyed by the trucking company shortly after a wreck. We act fast to preserve it.</p>
              </div>
            </div>
            <div>
              <img src="https://picsum.photos/id/1071/600/800" alt="Truck on a highway with focus on the wheels" className="rounded-lg shadow-lg aspect-[3/4] object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;