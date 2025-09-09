import React, { useState, useMemo, useCallback, ReactNode } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

/**
 * ReusableFormModal
 * ------------------
 * A headless-ish modal that can embed different forms (iframes or React components)
 * depending on which trigger button was clicked.
 *
 * Styling: Tailwind; Components: shadcn/ui
 *
 * Usage example is included at the bottom (ExampleUsage).
 */

export type EmbeddedForm =
  | {
      id: string;
      label: string;            // Button label
      title?: string;           // Modal title
      type: "iframe";
      src: string;              // Iframe src (e.g., GHL/Cognito/Formbricks/etc.)
      iframeTitle?: string;     // Accessible title for iframe
      allow?: string;           // Optional sandbox/allow
      className?: string;       // Optional iframe className
    }
  | {
      id: string;
      label: string;            // Button label
      title?: string;           // Modal title
      type: "component";
      component: React.ComponentType;
    };

export type ReusableFormModalProps = {
  forms: EmbeddedForm[];
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
  buttonSize?: React.ComponentProps<typeof Button>["size"];
  /**
   * Optional: render your own trigger instead of auto-generating buttons
   * Give you (openWith) to open specific form by id
   */
  children?: (openWith: (formId: string) => void) => ReactNode;
  /**
   * Optional: start with this form open
   */
  defaultOpenFormId?: string;
  /**
   * Optional: controlled open state
   */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function ReusableFormModal({
  forms,
  buttonVariant = "default",
  buttonSize = "default",
  children,
  defaultOpenFormId,
  open: controlledOpen,
  onOpenChange,
}: ReusableFormModalProps) {
  const [internalOpen, setInternalOpen] = useState<boolean>(Boolean(defaultOpenFormId));
  const isControlled = typeof controlledOpen === "boolean";
  const open = isControlled ? (controlledOpen as boolean) : internalOpen;

  const [activeFormId, setActiveFormId] = useState<string | null>(defaultOpenFormId ?? null);

  const activeForm = useMemo(() => forms.find(f => f.id === activeFormId) ?? null, [forms, activeFormId]);

  const handleOpenChange = useCallback((next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
    if (!next) setActiveFormId(null);
  }, [isControlled, onOpenChange]);

  const openWith = useCallback((formId: string) => {
    setActiveFormId(formId);
    handleOpenChange(true);
  }, [handleOpenChange]);

  return (
    <div className="w-full">
      {/* Auto-generated triggers if no render prop provided */}
      {!children && (
        <div className="flex flex-wrap gap-3">
          {forms.map((f) => (
            <Button
              key={f.id}
              variant={buttonVariant}
              size={buttonSize}
              onClick={() => openWith(f.id)}
              className="rounded-2xl"
            >
              {f.label}
            </Button>
          ))}
        </div>
      )}

      {/* Render prop: fully custom triggers */}
      {children && <div>{children(openWith)}</div>}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-3xl sm:max-w-4xl md:max-w-5xl lg:max-w-6xl p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-xl md:text-2xl font-semibold">
                {activeForm?.title ?? "Form"}
              </DialogTitle>
            </div>
          </DialogHeader>
          <div className="px-6 pb-6">
            {activeForm && activeForm.type === "iframe" && (
              <div className="rounded-2xl border bg-background">
                <iframe
                  title={activeForm.iframeTitle || activeForm.title || activeForm.label}
                  src={activeForm.src}
                  className={"w-full h-[70vh] rounded-2xl " + (activeForm.className ?? "")}
                  allow={activeForm.allow}
                />
              </div>
            )}

            {activeForm && activeForm.type === "component" && (
              <div className="rounded-2xl border bg-background p-4">
                <activeForm.component />
              </div>
            )}

            {!activeForm && (
              <div className="text-muted-foreground text-sm">Select a form to begin.</div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/*********************************
 * Example in-app usage section  *
 *********************************/

// Dummy local React form component for demonstration
function LocalContactForm() {
  return (
    <form className="grid gap-4">
      <div className="grid gap-2">
        <label className="text-sm">Full name</label>
        <input className="border rounded-lg px-3 py-2" placeholder="Jane Doe" />
      </div>
      <div className="grid gap-2">
        <label className="text-sm">Email</label>
        <input type="email" className="border rounded-lg px-3 py-2" placeholder="jane@example.com" />
      </div>
      <div className="grid gap-2">
        <label className="text-sm">Message</label>
        <textarea className="border rounded-lg px-3 py-2" rows={4} placeholder="How can we help?" />
      </div>
      <Button type="submit" className="rounded-2xl">Send</Button>
    </form>
  );
}

export default function ExampleUsage() {
  const forms: EmbeddedForm[] = [
    {
      id: "intake",
      label: "Open Partner Intake",
      title: "Partner Intake",
      type: "iframe",
      src: "https://example.com/your-intake-form", // Replace with your GHL/Cognito/etc. form URL
      iframeTitle: "Partner Intake Form",
    },
    {
      id: "callback",
      label: "Schedule Callback",
      title: "Schedule a Callback",
      type: "iframe",
      src: "https://example.com/calendar",
      iframeTitle: "Calendar Embed",
    },
    {
      id: "local",
      label: "Contact Support",
      title: "Contact Support",
      type: "component",
      component: LocalContactForm,
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Reusable Form Modal – Demo</h1>

      {/* Simple: auto-generated trigger buttons */}
      <ReusableFormModal forms={forms} />

      {/* Advanced: custom trigger layout via render prop */}
      <div className="pt-6">
        <ReusableFormModal forms={forms}>
          {(openWith) => (
            <div className="flex items-center gap-3">
              <Button onClick={() => openWith("intake")} className="rounded-2xl">Intake</Button>
              <Button onClick={() => openWith("callback")} variant="secondary" className="rounded-2xl">Book a Call</Button>
              <Button onClick={() => openWith("local")} variant="outline" className="rounded-2xl">Support</Button>
            </div>
          )}
        </ReusableFormModal>
      </div>
    </div>
  );
}


/*********************************
 * RetailHero integration (CTAs) *
 *********************************/

// Minimal local forms to demonstrate passing actual React components
function StartInquiryForm() {
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: wire into Supabase / GHL / email
        alert("Submitted. Replace this handler with your real submit logic.");
      }}
    >
      <div className="grid gap-2">
        <label className="text-sm">Full name</label>
        <input className="border rounded-lg px-3 py-2" placeholder="Jane Doe" required />
      </div>
      <div className="grid gap-2">
        <label className="text-sm">Email</label>
        <input type="email" className="border rounded-lg px-3 py-2" placeholder="jane@example.com" required />
      </div>
      <div className="grid gap-2">
        <label className="text-sm">Phone</label>
        <input className="border rounded-lg px-3 py-2" placeholder="(555) 555-5555" />
      </div>
      <Button type="submit" className="rounded-2xl">Start</Button>
    </form>
  );
}

function PricingPlans() {
  const plans = [
    { name: "Player", price: "$1,500", features: ["Up to 25 inquiries", "Email support" ] },
    { name: "Syndicate", price: "$1,800", features: ["Up to 35 inquiries", "Priority support" ] },
    { name: "Elite", price: "$2,500", features: ["Up to 50 inquiries", "White‑label reporting" ] },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {plans.map((p) => (
        <div key={p.name} className="rounded-2xl border p-5">
          <div className="text-xl font-semibold">{p.name}</div>
          <div className="text-3xl font-bold mt-1">{p.price}</div>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {p.features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
          <Button className="mt-4 w-full rounded-2xl">Choose {p.name}</Button>
        </div>
      ))}
    </div>
  );
}

// Drop‑in replacement for your provided RetailHero that wires CTAs to the reusable modal
export function RetailHeroWithModals() {
  const forms: EmbeddedForm[] = [
    { id: "start", label: "Start Your Inquiry Deletion", title: "Start Inquiry Deletion", type: "component", component: StartInquiryForm },
    { id: "pricing", label: "View Pricing Plans", title: "Pricing Plans", type: "component", component: PricingPlans },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url('https://d64gsuwffb70l.cloudfront.net/68bf74a869822214161919c9_1757377748125_18ff10c3.webp')`,
        }}
      />
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Fast <br />
            <span className="text-blue-400">Inquiry Deletion</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Remove your personal information from data brokers, background check sites,
            and online databases with our professional deletion services.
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

          {/* Use render‑prop to place CTAs exactly as designed */}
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
}
