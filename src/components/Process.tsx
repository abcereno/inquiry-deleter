import React from 'react';

const Process: React.FC = () => {
  const steps = [
    {
      step: "01",
      title: "Initial Scan",
      description: "We scan 500+ data broker sites to identify where your personal information appears online."
    },
    {
      step: "02", 
      title: "Removal Requests",
      description: "Our team submits professional removal requests to each site using proven legal strategies."
    },
    {
      step: "03",
      title: "Verification",
      description: "We verify successful removals and follow up on any sites that require additional action."
    },
    {
      step: "04",
      title: "Ongoing Monitoring",
      description: "Continuous monitoring ensures your information stays removed with automatic re-removal when needed."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Streamlined Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've perfected a systematic approach that removes your personal information 
            efficiently and keeps it private long-term.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col md:flex-row items-center mb-12 last:mb-0">
              <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {step.step}
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block w-px h-16 bg-gray-300 mx-8"></div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-blue-50 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Average Timeline</h3>
            <p className="text-gray-600 mb-6">Most removals are completed within 30-60 days, with ongoing monitoring for life.</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Start Your Removal Process
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;