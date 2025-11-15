
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 py-8 border-t border-slate-800">
      <div className="container mx-auto px-6 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} besthoustontruckaccidentlawyers.com. All Rights Reserved.</p>
        <p className="mt-2">
          This is an attorney advertising service. We are not a law firm or a referral service. We connect you with a qualified lawyer in your area for a free, no-obligation case evaluation.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
