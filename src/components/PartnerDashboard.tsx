import React from 'react';
import { ReusableFormModal, type EmbeddedForm } from "./ReusableFormModal";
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

const PartnerDashboard: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Partner Client Tracking
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Provide your clients with complete transparency through our partner dashboard. 
              Track removal progress, view detailed reports, and manage multiple client cases efficiently.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-4"></div>
                <span className="text-lg">Real-time removal status updates</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                <span className="text-lg">Client progress tracking</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-4"></div>
                <span className="text-lg">Detailed analytics and reporting</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-4"></div>
                <span className="text-lg">Automated client notifications</span>
              </div>
            </div>

          {/* Modal wrapper: preserves your CTA layout */}
          <ReusableFormModal forms={forms}>
            {(openWith) => (
              <div className="flex flex-col sm:flex-row gap-4 justify-start mt-10">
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

          <div className="relative">
            <img 
              src="https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377766396_27912764.webp"
              alt="Partner Dashboard Interface"
              className="rounded-xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent rounded-xl"></div>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">10+</div>
            <div className="text-gray-300">Active Partners</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">1.5K+</div>
            <div className="text-gray-300">Clients Completed</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">99.2%</div>
            <div className="text-gray-300">Partner Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerDashboard;