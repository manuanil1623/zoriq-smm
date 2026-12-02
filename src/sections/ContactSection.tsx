import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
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
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-navy text-softwhite overflow-hidden"
    >
      {/* Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full bg-electric/20 blur-[160px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-[480px] h-[480px] rounded-full bg-violet/20 blur-[160px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Info & Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
              08 // START YOUR PROJECT
            </span>
            <h2
              className="mt-3 font-display font-bold text-softwhite leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}
            >
              LET&apos;S CREATE SOMETHING{" "}
              <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">
                EXTRAORDINARY.
              </span>
            </h2>
            <p className="mt-4 text-base text-lightgrey/80 leading-relaxed">
              Have a project in mind? Tell us about your business and let&apos;s
              build something powerful together.
            </p>

            {/* Contact Cards */}
            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-4 rounded-2xl liquid-glass-dark p-4 hover:border-cyan/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-electric/20 border border-electric/30 flex items-center justify-center text-cyan shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-lightgrey/60">
                    Email Us
                  </span>
                  <span className="block text-sm font-medium text-softwhite truncate">
                    {CONTACT_INFO.email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl liquid-glass-dark p-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="flex-1 flex items-center justify-between gap-2">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-lightgrey/60">
                      WhatsApp / Phone
                    </span>
                    <span className="block text-sm font-medium text-softwhite">
                      {CONTACT_INFO.whatsappDisplay}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-cyan">
                    Coming Soon
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl liquid-glass-dark p-4">
                <div className="w-11 h-11 rounded-xl bg-violet/20 border border-violet/30 flex items-center justify-center text-violet shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-lightgrey/60">
                    Regions
                  </span>
                  <span className="block text-sm font-medium text-softwhite">
                    {CONTACT_INFO.locationDisplay}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ZORIQ Instagram @zoriq7"
                className="inline-flex items-center gap-2 rounded-full liquid-glass-dark px-4 py-2 text-xs font-medium text-softwhite hover:border-cyan/40 transition-colors"
              >
                <Instagram className="w-4 h-4 text-cyan" />
                {CONTACT_INFO.instagramHandle}
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ZORIQ Facebook"
                className="inline-flex items-center gap-2 rounded-full liquid-glass-dark px-4 py-2 text-xs font-medium text-softwhite hover:border-cyan/40 transition-colors"
              >
                <Facebook className="w-4 h-4 text-electric" />
                Facebook
              </a>
            </div>
          </motion.div>

          {/* Right Column: Liquid Glass Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl liquid-glass-dark glass-sheen p-6 sm:p-9 space-y-5"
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
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-electric to-violet py-4 px-7 text-sm sm:text-base font-semibold text-softwhite shadow-glow-blue transition-all duration-300 hover:scale-[1.01] hover:shadow-glow-violet disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};
