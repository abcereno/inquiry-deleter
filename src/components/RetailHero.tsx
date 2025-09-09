import React, { useEffect } from "react";
import { ReusableFormModal, type EmbeddedForm } from "./ReusableFormModal";

/* --- Load LeadConnector form script once --- */
function useLeadConnectorScript() {
  useEffect(() => {
    const src = "https://link.msgsndr.com/js/form_embed.js";
    if (document.querySelector(`script[src="${src}"]`)) return;
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    document.body.appendChild(s);
    // We keep the script for subsequent mounts; no cleanup needed.
  }, []);
}

/* --- Local component forms to render inside the modal --- */
const StartInquiryForm: React.FC = () => {
  useLeadConnectorScript();

  return (
    <div
      className="rounded-2xl overflow-y-scroll border border-white/10 bg-white/5"
      style={{ height: "70vh" }} // ensures iframe fills modal content area
    >
      <iframe
        src="https://api.leadconnectorhq.com/widget/form/JujQjcM3FAQvjo0nqCI6"
        id="inline-JujQjcM3FAQvjo0nqCI6"
        title="Individual Agreement Form"
        data-layout='{"id":"INLINE"}'
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Individual Agreement Form"
        data-height="1397"
        data-layout-iframe-id="inline-JujQjcM3FAQvjo0nqCI6"
        data-form-id="JujQjcM3FAQvjo0nqCI6"
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          borderRadius: 12,
        }}
      />
    </div>
  );
};

const PricingPlans: React.FC = () => {
  const plans = [
    { name: "25 Inquiries", price: "$499", features: ["Up to 25 inquiries", "Email support"] },
    { name: "50 - 100 Inquiries", price: "$998", features: ["Up to 50 inquiries", "Priority support"] },
    { name: "100+ Inquiries", price: "$1497", features: ["Up to 100 inquiries", "Expedited Deletion"] },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3 text-left">
      {plans.map((p) => (
        <div key={p.name} className="rounded-2xl border border-white/20 p-5 bg-white/5">
          <div className="text-xl font-semibold">{p.name}</div>
          <div className="text-3xl font-bold mt-1">{p.price}</div>
          <ul className="mt-4 space-y-2 text-sm text-black-100/80">
            {p.features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
          <ReusableFormModal forms={forms}>
            {(openWith) => (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => openWith("start")}
                  className="bg-blue-600 mt-10 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
                >
                  Choose {p.name}
                </button>
              </div>
            )}
          </ReusableFormModal>
        </div>
      ))}
    </div>
  );
};

/* --- Forms config passed to the reusable modal --- */
const forms: EmbeddedForm[] = [
  {
    id: "start",
    label: "Start Your Inquiry Deletion",
    title: "Start Inquiry Deletion",
    type: "component",
    component: StartInquiryForm,
  },
  {
    id: "pricing",
    label: "View Pricing Plans",
    title: "Pricing Plans",
    type: "component",
    component: PricingPlans,
  },
];

const RetailHero: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377748125_18ff10c3.webp')",
        }}
      />
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Fast <br />
            <span className="text-blue-400">Inquiry Deletion</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Remove your personal information from data brokers, background check sites, and online databases with our
            professional deletion services.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-400">98%</div>
              <div className="text-sm text-blue-200">Success Rate</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-400">500+</div>
              <div className="text-sm text-blue-200">Clients Completed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-400">10K+</div>
              <div className="text-sm text-blue-200">Inquiries Removed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-400">30</div>
              <div className="text-sm text-blue-200">Day Guarantee</div>
            </div>
          </div>

          {/* Modal wrapper: keeps your exact CTA layout */}
          <ReusableFormModal forms={forms}>
            {(openWith) => (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => openWith("start")}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
                >
                  Start Your Inquiry Deletion
                </button>
                <button
                  onClick={() => openWith("pricing")}
                  className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
                >
                  View Pricing Plans
                </button>
              </div>
            )}
          </ReusableFormModal>
        </div>
      </div>
    </section>
  );
};

export default RetailHero;
