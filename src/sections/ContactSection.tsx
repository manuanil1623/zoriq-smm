import React, { useEffect, useState } from "react";
import {
  Send,
  Mail,
  MessageCircle,
  Instagram,
  Facebook,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
} from "lucide-react";
import { CONTACT_INFO, SERVICES } from "../data/agencyData";
import { submitContactInquiry } from "../lib/contactSubmit";

interface ContactSectionProps {
  preselectedService?: string;
  preselectedBudget?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService = "",
  preselectedBudget = "",
}) => {
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    preselectedService || SERVICES[0].title
  );
  const [budget, setBudget] = useState(preselectedBudget || "GROWTH (₹7,999/month)");
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (preselectedService) setService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedBudget) setBudget(preselectedBudget);
  }, [preselectedBudget]);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (businessName.trim().length < 2) {
      nextErrors.businessName = "Please enter your business or brand name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phone.trim().length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (description.trim().length < 10) {
      nextErrors.description =
        "Please share a brief description of your project (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMessage("");

    if (!validate()) return;

    setStatus("loading");
    try {
      const result = await submitContactInquiry({
        fullName,
        businessName,
        email,
        phone,
        service,
        budget,
        description,
        honeypot,
      });
      setStatus("success");
      setFeedbackMessage(result.message);
      setFullName("");
      setBusinessName("");
      setEmail("");
      setPhone("");
      setDescription("");
    } catch (err) {
      setStatus("error");
      setFeedbackMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  };


  return (
    <section id="contact" className="sec text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Info & Channels */}
        <div className="lg:col-span-5 bl">
          <span className="tg">Contact</span>
          <h2
            className="mt-[18px] mb-4 font-medium text-white"
            style={{ fontSize: "clamp(34px, 5.5vw, 56px)" }}
          >
            Let&apos;s create something extraordinary
          </h2>
          <p className="text-[16px] text-[var(--mut)] leading-relaxed">
            Have a project in mind? Tell us about your business and let&apos;s
            build something powerful together.
          </p>

          {/* Contact Cards */}
          <div className="mt-8 space-y-3">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="cd !p-4 flex items-center gap-4 no-underline hover:border-white/25 transition-colors"
            >
              <div className="ic shrink-0">
                <Mail className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs text-[var(--mut)]">Email</span>
                <span className="block text-sm font-medium text-white truncate">
                  {CONTACT_INFO.email}
                </span>
              </div>
            </a>

            <div className="cd !p-4 flex items-center gap-4">
              <div className="ic shrink-0">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 flex items-center justify-between gap-2">
                <div>
                  <span className="block text-xs text-[var(--mut)]">
                    WhatsApp / Phone
                  </span>
                  <span className="block text-sm font-medium text-white">
                    {CONTACT_INFO.whatsappDisplay}
                  </span>
                </div>
                <span className="tg">Coming Soon</span>
              </div>
            </div>

            <div className="cd !p-4 flex items-center gap-4">
              <div className="ic shrink-0">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="block text-xs text-[var(--mut)]">Regions</span>
                <span className="block text-sm font-medium text-white">
                  {CONTACT_INFO.locationDisplay}
                </span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ZORIQ Instagram @zoriq7"
              className="tg inline-flex items-center gap-2 no-underline hover:bg-white/15 transition-colors"
            >
              <Instagram className="w-4 h-4" />
              {CONTACT_INFO.instagramHandle}
            </a>
            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ZORIQ Facebook"
              className="tg inline-flex items-center gap-2 no-underline hover:bg-white/15 transition-colors"
            >
              <Facebook className="w-4 h-4" />
              Facebook
            </a>
          </div>
        </div>

        {/* Right Column: Editorial Form Card */}
        <div className="lg:col-span-7 bl">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="cd !p-6 sm:!p-9 space-y-5"
          >
              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Website</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-mono uppercase tracking-wider text-lightgrey/80 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-softwhite placeholder:text-lightgrey/40 focus:outline-none focus:border-cyan focus:ring-1 focus:ring-cyan transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="businessName"
                    className="block text-xs font-mono uppercase tracking-wider text-lightgrey/80 mb-2"
                  >
                    Business Name *
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Your brand or company"
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-softwhite placeholder:text-lightgrey/40 focus:outline-none focus:border-cyan focus:ring-1 focus:ring-cyan transition-colors"
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono uppercase tracking-wider text-lightgrey/80 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-softwhite placeholder:text-lightgrey/40 focus:outline-none focus:border-cyan focus:ring-1 focus:ring-cyan transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-mono uppercase tracking-wider text-lightgrey/80 mb-2"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 / +971 ..."
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-softwhite placeholder:text-lightgrey/40 focus:outline-none focus:border-cyan focus:ring-1 focus:ring-cyan transition-colors"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-mono uppercase tracking-wider text-lightgrey/80 mb-2"
                  >
                    Service Required
                  </label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl bg-charcoal border border-white/15 px-4 py-3 text-sm text-softwhite focus:outline-none focus:border-cyan focus:ring-1 focus:ring-cyan transition-colors"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Full Digital Growth Package">
                      Full Digital Growth Package
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-xs font-mono uppercase tracking-wider text-lightgrey/80 mb-2"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-xl bg-charcoal border border-white/15 px-4 py-3 text-sm text-softwhite focus:outline-none focus:border-cyan focus:ring-1 focus:ring-cyan transition-colors"
                  >
                    <option value="Under ₹3,999 (Reels / Design / Setup)">
                      Under ₹3,999 (Reels / Design / Setup)
                    </option>
                    <option value="STARTER (₹4,999/month)">
                      STARTER — ₹4,999/month
                    </option>
                    <option value="GROWTH (₹7,999/month)">
                      GROWTH — ₹7,999/month
                    </option>
                    <option value="PREMIUM (₹14,999/month)">
                      PREMIUM — ₹14,999/month
                    </option>
                    <option value="Website Development (₹3,999 – ₹24,999+)">
                      Website Development (₹3,999 – ₹24,999+)
                    </option>
                    <option value="Custom Enterprise / International">
                      Custom / International Quote
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-xs font-mono uppercase tracking-wider text-lightgrey/80 mb-2"
                >
                  Project Description *
                </label>
                <textarea
                  id="description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your business, goals, and timeline..."
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-softwhite placeholder:text-lightgrey/40 focus:outline-none focus:border-cyan focus:ring-1 focus:ring-cyan transition-colors resize-y"
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <p>{feedbackMessage}</p>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl bg-rose-500/15 border border-rose-400/30 p-4 text-sm text-rose-200"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <p>{feedbackMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="pillb w-full justify-center cursor-pointer border-0 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending Inquiry...
                  </>
                ) : (
                  <>
                    Send Project Inquiry
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
        </div>
      </div>
    </section>
  );
};
