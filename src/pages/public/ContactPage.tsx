import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PageContainer from "../../components/ui/PageContainer";
import Button from "../../components/ui/Button";

import {
  submitContactInquiry,
  type ContactInquiryInput,
} from "../../features/contact/services/contactService";

const emailAddresses = [
  "aftabhussain8689@gmail.com",
  "aftab@worldtravelandtours.pk",
];

const whatsappNumbers = [
  {
    display: "+92 315 8689654",
    link: "923158689654",
  },
  {
    display: "+92 355 5952959",
    link: "923555952959",
  },
];

const initialForm: ContactInquiryInput = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function ContactPage() {
  const [form, setForm] = useState<ContactInquiryInput>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const updateField = (field: keyof ContactInquiryInput, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    try {
      setIsSubmitting(true);

      const result = await submitContactInquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone?.trim() || undefined,
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      setSuccessMessage(
        result.reference
          ? `Your message has been submitted successfully. Reference: ${result.reference}`
          : "Your message has been submitted successfully. Our team will get back to you.",
      );

      setForm(initialForm);
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "response" in error
          ? (
              error as {
                response?: {
                  data?: { message?: string };
                };
              }
            ).response?.data?.message
          : undefined;

      setErrorMessage(
        message ||
          "We couldn't submit your message. Please try again or contact us directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-[#DCE5E6] bg-white px-4 py-3.5 text-sm text-[#14243D] shadow-sm outline-none transition placeholder:text-[#89969D] focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#78B5C0] dark:focus:ring-[#78B5C0]/10";

  const labelClassName =
    "mb-2 block text-sm font-semibold text-[#263F59] dark:text-slate-200";

  return (
    <div className="min-h-screen bg-[#F4F7F7] transition-colors duration-300 dark:bg-[#0B1422]">
      <Header activePath="/contact" />

      <main>
        <section className="relative isolate overflow-hidden bg-[#14243D] px-4 py-16 text-white sm:px-6 sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#367F91]/25 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-36 left-1/4 h-96 w-96 rounded-full bg-[#78B5C0]/15 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1/3 top-1/2 h-48 w-48 rounded-full bg-white/5 blur-3xl"
          />

          <PageContainer className="relative">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B8D9DE] backdrop-blur-md">
                <MessageCircle size={15} />
                Contact TourFlow
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let's Talk About
                <span className="block text-[#78B5C0]">
                  Your Next Journey
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[#D6E0E7] sm:text-base">
                Have a question about a destination or tour package? Send us a
                message or contact our team directly.
              </p>

              <div className="mt-8 h-1 w-20 rounded-full bg-[#78B5C0]" />
            </div>
          </PageContainer>
        </section>

        <PageContainer className="py-10 sm:py-12 lg:py-14">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
            <section className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                  Contact Information
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
                  Get in Touch
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#718087] dark:text-slate-300">
                  Choose the contact method that works best for you. You can
                  email us, message us on WhatsApp, or submit the inquiry form.
                </p>
              </div>

              <div className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#78B5C0]/15 dark:text-[#8BCBD5]">
                    <Mail size={20} />
                  </div>

                  <h3 className="font-bold text-[#14243D] dark:text-slate-100">
                    Email Us
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  {emailAddresses.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block break-all text-sm font-medium text-[#367F91] transition hover:text-[#14243D] dark:text-[#8BCBD5] dark:hover:text-white"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#78B5C0]/15 dark:text-[#8BCBD5]">
                    <MessageCircle size={20} />
                  </div>

                  <h3 className="font-bold text-[#14243D] dark:text-slate-100">
                    WhatsApp
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  {whatsappNumbers.map((number) => (
                    <a
                      key={number.link}
                      href={`https://wa.me/${number.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-[#367F91] transition hover:text-[#14243D] dark:text-[#8BCBD5] dark:hover:text-white"
                    >
                      <Phone size={15} />
                      {number.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9E5DB] text-[#92724F] dark:bg-amber-500/10 dark:text-amber-300">
                    <MapPin size={20} />
                  </div>

                  <h3 className="font-bold text-[#14243D] dark:text-slate-100">
                    Location
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-7 text-[#718087] dark:text-slate-300">
                  Contact us by email or WhatsApp for location and meeting
                  information.
                </p>
              </div>
            </section>

            <section className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-7 lg:p-8">
              <div className="mb-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                  Send an Inquiry
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#14243D] dark:text-slate-100 sm:text-3xl">
                  How Can We Help?
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#718087] dark:text-slate-300">
                  Complete the form below and our team will receive your
                  message.
                </p>
              </div>

              {successMessage && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-[#B8D9DE] bg-[#EAF2F3] p-4 text-sm leading-6 text-[#245E6C] dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 shrink-0" size={19} />
                  {successMessage}
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                >
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClassName}>
                      Full Name *
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      placeholder="Your name"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelClassName}>
                      Email Address *
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      placeholder="you@example.com"
                      className={inputClassName}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-phone" className={labelClassName}>
                    Phone Number
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    maxLength={30}
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    placeholder="+92..."
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className={labelClassName}>
                    Subject *
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={150}
                    value={form.subject}
                    onChange={(event) =>
                      updateField("subject", event.target.value)
                    }
                    placeholder="What would you like to discuss?"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClassName}>
                    Message *
                  </label>

                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={6}
                    value={form.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    placeholder="Tell us how we can help..."
                    className={`${inputClassName} resize-y leading-6`}
                  />

                  <p className="mt-2 text-right text-xs text-[#89969D] dark:text-slate-500">
                    {form.message.length}/5000
                  </p>
                </div>

                <Button
                  type="submit"
                  block
                  size="lg"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending Message..." : "Send Message"}
                  {!isSubmitting && <Send size={17} />}
                </Button>

                <p className="text-center text-xs leading-5 text-[#89969D] dark:text-slate-500">
                  Your inquiry will be submitted securely through the TourFlow
                  contact service.
                </p>
              </form>
            </section>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}

export default ContactPage;