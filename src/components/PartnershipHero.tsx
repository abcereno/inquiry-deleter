import React from "react";
import { ReusableFormModal, type EmbeddedForm } from "./ReusableFormModal";

/* Optional: a simple component to show benefits in the second CTA */
const PartnerBenefits: React.FC = () => {
  const benefits = [
    { title: "White-Label Delivery", desc: "We operate as your silent backend team." },
    { title: "API & Portal", desc: "Integrate status, webhooks, and partner dashboards." },
    { title: "Revenue Share", desc: "Competitive margins with transparent reporting." },
    { title: "24/7 Support", desc: "Priority resolution for VIP partner pipelines." },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {benefits.map((b) => (
        <div key={b.title} className="rounded-2xl border border-white/20 p-5 bg-white/5">
          <div className="text-lg font-semibold">{b.title}</div>
          <p className="mt-2 text-sm text-blue-100/80">{b.desc}</p>
        </div>
      ))}
    </div>
  );
};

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
  },
  {
    id: "benefits",
    label: "View Partnership Benefits",
    title: "Partnership Benefits",
    type: "component",
    component: PartnerBenefits,
  },
];

const PartnershipHero: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-blue-800 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757378495326_a994db3c.webp')",
        }}
      />
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Partner with <br />
            <span className="text-blue-400"> InquiryDelete</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            White-label data removal services for law firms, financial institutions,
            and businesses serving privacy-conscious clients.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-400">50+</div>
              <div className="text-sm text-blue-200">Active Partners</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-400">API</div>
              <div className="text-sm text-blue-200">Integration</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-400">40%</div>
              <div className="text-sm text-blue-200">Revenue Share</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-400">24/7</div>
              <div className="text-sm text-blue-200">Support</div>
            </div>
          </div>

          {/* Modal wrapper: preserves your CTA layout */}
          <ReusableFormModal forms={forms}>
            {(openWith) => (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => openWith("book")}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
                >
                  Become a Partner
                </button>
                <a href="#benefits" className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
                  View Partnership Benefits
                </a>
              </div>
            )}
          </ReusableFormModal>
        </div>
      </div>
    </section>
  );
};

export default PartnershipHero;
