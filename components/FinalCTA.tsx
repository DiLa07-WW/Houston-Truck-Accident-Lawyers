
import React from 'react';
import LeadForm from './LeadForm';

const FinalContact: React.FC = () => {
  return (
    <section id="contact-us" className="bg-slate-800 py-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Contact Us Today For Your <span className="text-red-500">Free Case Review</span>
            </h2>
            <p className="mt-6 text-lg text-slate-300 max-w-xl mx-auto lg:mx-0">
              Your time to file a claim is limited by Texas law. Don't wait until it's too late. Our team of experienced Houston truck accident lawyers is available 24/7 to listen to your story and explain your legal options. The consultation is always free, and you owe us nothing unless we win your case.
            </p>
            <div className="mt-8">
              <a href="tel:1-800-555-1234" className="text-2xl font-bold text-white hover:text-red-500 transition-colors">
                Call Now: 1-800-555-1234
              </a>
            </div>
          </div>
          <div>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalContact;
