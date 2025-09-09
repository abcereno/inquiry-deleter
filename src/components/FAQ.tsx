import React, { useState } from 'react';
import { ReusableFormModal, type EmbeddedForm } from "./ReusableFormModal";

/* Forms config passed to the reusable modal */
const forms: EmbeddedForm[] = [
  {
    id: "book",
    label: "Become a Partner",
    title: "Book a Partner Call",
    type: "iframe",
    // Your booking link embedded in the modal
    src: "https://api.leadconnectorhq.com/widget/booking/I7xFVVa8mWecX6ywbVFB",
    iframeTitle: "Partner Booking",
  }
];
const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does the removal process take?",
      answer: "Most removals are completed within 30-60 days. Some sites may take longer due to their specific removal processes, but we provide regular updates throughout."
    },
    {
      question: "What types of sites do you remove information from?",
      answer: "We remove information from data brokers, people search engines, background check sites, court records, social media platforms, and more. We monitor over 500 sites continuously."
    },
    {
      question: "Is the removal permanent?",
      answer: "We provide ongoing monitoring to ensure removed information stays down. If your information reappears, we automatically submit new removal requests at no additional cost."
    },
    {
      question: "What information do you need from me?",
      answer: "We need basic information like your name, current and previous addresses, phone numbers, and email addresses to conduct a thorough search and removal process."
    },
    {
      question: "Do you offer a guarantee?",
      answer: "Yes, we offer a 30-day money-back guarantee. If we can't remove your information from the sites we identify, you get a full refund."
    },
    {
      question: "How do partners track their clients' progress?",
      answer: "Partners get access to our comprehensive dashboard with real-time updates, progress tracking, detailed reporting, and automated client notifications."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about our privacy protection services 
            and removal process.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 last:border-b-0">
              <button
                className="w-full text-left py-6 flex justify-between items-center hover:text-blue-600 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-semibold pr-8">{faq.question}</span>
                <span className="text-2xl text-blue-600 flex-shrink-0">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              {openIndex === index && (
                <div className="pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Still have questions?</p>
          <ReusableFormModal forms={forms}>
            {(openWith) => (
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                <button
                  onClick={() => openWith("book")}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
                >
                  Become a Partner
                </button>
              </div>
            )}
          </ReusableFormModal>
        </div>
      </div>
    </section>
  );
};

export default FAQ;