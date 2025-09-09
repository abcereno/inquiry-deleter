import React from 'react';

const PartnershipFeatures: React.FC = () => {
  const features = [
    {
      title: "White-Label Solution",
      description: "Offer data removal services under your own brand with custom branding and client portals.",
      icon: "🏷️"
    },
    {
      title: "API Integration",
      description: "Seamlessly integrate our services into your existing systems with our robust API.",
      icon: "🔌"
    },
    {
      title: "Revenue Sharing",
      description: "Earn up to 40% commission on every client you refer with transparent reporting.",
      icon: "💰"
    },
    {
      title: "Dedicated Support",
      description: "Get priority support with dedicated account managers and technical assistance.",
      icon: "🎯"
    },
    {
      title: "Bulk Processing",
      description: "Handle multiple client requests efficiently with our bulk processing capabilities.",
      icon: "⚡"
    },
    {
      title: "Custom Reporting",
      description: "Provide detailed progress reports to your clients with branded documentation.",
      icon: "📊"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Partnership Benefits
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to offer professional data removal services to your clients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-xl p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">API Integration Made Simple</h3>
              <p className="text-gray-600 mb-6">
                Our RESTful API allows you to seamlessly integrate data removal services 
                into your existing workflows and client management systems.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium">
                View API Documentation
              </button>
            </div>
            <div className="flex-1">
              <img 
                src="https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757378508022_6f447ad7.webp" 
                alt="API Integration Dashboard"
                className="w-full rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipFeatures;