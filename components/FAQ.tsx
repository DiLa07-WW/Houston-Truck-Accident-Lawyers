
import React, { useState } from 'react';
import { PlusIcon, MinusIcon } from './Icons';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How long do I have to file a truck accident claim in Texas?",
      answer: "In Texas, the statute of limitations for personal injury claims, including truck accidents, is generally two years from the date of the accident. However, the details can be complex. If you are filing against a government entity, the deadline is much shorter. It is critical to contact a Houston truck accident lawyer immediately to protect your rights and ensure you don't miss this crucial deadline."
    },
    {
      question: "Why are truck accident cases so complex?",
      answer: "Unlike car accidents, truck wrecks involve complex federal (FMCSA) regulations, multiple liable parties (the driver, the trucking company, the cargo loader, the truck manufacturer), and massive corporate insurance policies. Trucking companies deploy rapid-response teams to accident scenes to protect their interests. You need a lawyer who knows how to counter these tactics, preserve evidence like 'black box' data, and navigate the complex legal landscape."
    },
    {
      question: "What is my truck accident case worth?",
      answer: "The value of your case depends on many factors, including the severity of your injuries, your total medical bills (past and future), lost wages, loss of future earning capacity, and your pain and suffering. Our experienced commercial vehicle accident lawyers in Houston will conduct a thorough investigation to calculate the maximum Texas truck accident compensation you are owed and fight for every dollar."
    },
    {
      question: "What does it cost to hire a Houston truck accident lawyer?",
      answer: "We handle all personal injury cases on a contingency fee basis. This means you pay us nothing unless and until we win your case. Our fee is a percentage of the settlement or verdict we obtain for you. This is our 'No Win, No Fee' guarantee. Your initial consultation and free truck accident case review are also 100% free and confidential."
    }
  ];

  return (
    <section id="faq" className="bg-slate-800 py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Frequently Asked Questions About Houston Truck Accidents
          </h2>
        </div>
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-slate-900 border border-slate-700 rounded-lg">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left p-6"
              >
                <h3 className="text-xl font-semibold text-white">{faq.question}</h3>
                <div className="text-red-500">
                  {openIndex === index ? <MinusIcon className="w-6 h-6" /> : <PlusIcon className="w-6 h-6" />}
                </div>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}
              >
                <div className="p-6 pt-0">
                  <p className="text-slate-300">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
