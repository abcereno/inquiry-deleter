import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    {
      number: "98.5%",
      label: "Successful Removals",
      description: "Industry-leading success rate"
    },
    {
      number: "500+",
      label: "Sites Monitored",
      description: "Comprehensive coverage"
    },
    {
      number: "50K+",
      label: "Records Removed",
      description: "Protecting thousands daily"
    },
    {
      number: "24/7",
      label: "Monitoring",
      description: "Continuous protection"
    },
    {
      number: "30-Day",
      label: "Guarantee",
      description: "Results or money back"
    },
    {
      number: "15K+",
      label: "Happy Clients",
      description: "Trusted by thousands"
    },
    {
      number: "5 Years",
      label: "Experience",
      description: "Proven track record"
    },
    {
      number: "99.9%",
      label: "Uptime",
      description: "Reliable service"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Results That Speak
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Our track record demonstrates our commitment to protecting your privacy 
            with measurable, consistent results.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-blue-100 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-blue-200">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Protect Your Privacy?</h3>
            <p className="text-blue-100 mb-6">
              Join thousands of satisfied clients who have successfully removed their 
              personal information from the internet.
            </p>
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors">
              Get Your Free Privacy Scan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;