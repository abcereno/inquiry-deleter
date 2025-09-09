import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      image: "https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377749597_cf55fd43.webp",
      quote: "They removed my information from over 200 sites in just 45 days. My Inquiries is finally protected and I can sleep better at night."
    },
    {
      name: "Michael Chen",
      role: "Software Engineer", 
      image: "https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377756096_db3735d8.webp",
      quote: "The ongoing monitoring service is incredible. They catch new listings before I even know about them and remove them automatically."
    },
    {
      name: "Emily Rodriguez",
      role: "Business Owner",
      image: "https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377751461_86998f13.webp",
      quote: "As a business owner, protecting my personal information was crucial. Their professional service exceeded all expectations."
    },
    {
      name: "David Thompson",
      role: "Real Estate Agent",
      image: "https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377758006_16a570de.webp",
      quote: "The partner dashboard makes it easy to track my clients' progress. My customers love the transparency and results."
    },
    {
      name: "Lisa Park",
      role: "Attorney",
      image: "https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377753298_0335802a.webp",
      quote: "Their legal approach to removals is thorough and effective. I recommend them to all my clients who need Inquiries Deleted."
    },
    {
      name: "James Wilson",
      role: "Consultant",
      image: "https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377760159_57e09b40.webp",
      quote: "The 98% success rate isn't just marketing - they actually deliver. My credit report is completely clean now."
    }
  ];

  return (
    <section className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Client Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how we've helped thousands of clients protect their Inquiries and 
            regain control of their personal information online.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic">"{testimonial.quote}"</p>
              <div className="flex text-yellow-400 mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;