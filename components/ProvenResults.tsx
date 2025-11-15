import React from 'react';

const ProvenResults: React.FC = () => {
  return (
    <section id="proven-results" className="bg-white text-slate-800 py-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Experienced Houston Truck Accident Lawyers with Proven Results
            </h2>
            <div className="prose prose-lg mt-6 text-slate-600">
                <p>
                    For over 40 years, our firm has been a steadfast advocate for individuals and families devastated by catastrophic trucking accidents. We have a proven record of holding negligent trucking companies and their insurers accountable, securing millions of dollars in personal injury settlements and verdicts for our clients.
                </p>
                <p>
                    Our Houston truck accident attorneys meticulously investigate each case, from analyzing black box data to deposing company executives. We prepare every case as if it will go to trial, a strategy that ensures we negotiate from a position of maximum strength. We are committed to fighting for the maximum Texas truck accident compensation for your medical bills, lost income, and pain and suffering.
                </p>
            </div>
            <a 
              href="#form-container" 
              className="inline-block mt-8 px-8 py-4 bg-red-600 text-white font-bold text-lg rounded-lg shadow-md hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
            >
              Get Your Free Case Review
            </a>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              src="https://i.imgur.com/5sh7IyD.jpeg" 
              alt="Experienced Houston truck accident attorney ready to help" 
              className="rounded-lg shadow-2xl w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProvenResults;