
import React from 'react';
import { QuoteIcon } from './Icons';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "I was terrified after my 18-wheeler accident. The team took my case and fought the trucking company every step of the way. I can't express my gratitude for the outcome.",
      author: "J. Rodriguez",
    },
    {
      quote: "They treated me like family and got me a settlement that covered all my medical bills and lost wages. Don't call anyone else if you need a Houston truck accident lawyer.",
      author: "M. Davis",
    },
    {
      quote: "After my wreck with a commercial vehicle, I was lost. Their attorneys guided me through the entire process and secured the compensation I deserved. Highly recommend.",
      author: "S. Chen",
    }
  ];

  return (
    <section id="testimonials" className="bg-white text-slate-800 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-slate-600">
            We are proud to have helped countless families in Houston get the justice and compensation they deserve.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-slate-50 rounded-lg p-8 shadow-lg border border-slate-200">
              <QuoteIcon className="w-10 h-10 text-blue-300 mb-4" />
              <p className="text-slate-700 text-lg italic">"{testimonial.quote}"</p>
              <p className="mt-6 font-bold text-slate-800 text-right">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
