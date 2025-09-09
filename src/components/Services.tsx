import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Data Broker Removal",
      description: "Remove your information from major data brokers like Spokeo, WhitePages, and BeenVerified.",
      features: ["500+ sites monitored", "Automated removal process", "Monthly re-scans"]
    },
    {
      title: "Background Check Sites",
      description: "Eliminate your presence from background check and people search engines.",
      features: ["Court records removal", "Address history cleanup", "Phone number protection"]
    },
    {
      title: "Social Media Cleanup",
      description: "Secure your social media presence and remove unwanted mentions.",
      features: ["Profile optimization", "Mention removal", "Privacy settings audit"]
    },
    {
      title: "Ongoing Monitoring",
      description: "Continuous monitoring to ensure your information stays private.",
      features: ["24/7 monitoring", "Instant alerts", "Automatic re-removal"]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What We Do
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive privacy protection services designed to remove your personal 
            information from the internet and keep it private.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-blue-600 rounded"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;