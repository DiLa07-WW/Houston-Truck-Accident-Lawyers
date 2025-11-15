
import React from 'react';

const FullWidthCTA: React.FC = () => {
  return (
    <section className="bg-blue-800 py-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
          Get a Free Consultation Today. No Win, No Fee.
        </h2>
        <p className="mt-4 text-lg text-blue-200 max-w-2xl mx-auto">
          Find out how our dedicated Houston 18-wheeler accident attorneys can fight for you.
        </p>
        <a
          href="#form-container"
          className="mt-8 inline-block bg-red-600 hover:bg-red-700 text-white font-bold text-xl py-4 px-10 rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-300"
        >
          Speak to an Attorney Now
        </a>
      </div>
    </section>
  );
};

export default FullWidthCTA;