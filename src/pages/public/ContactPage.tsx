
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

  const updateField = (
    field: keyof ContactInquiryInput,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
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
          : "Your message has been submitted successfully. Our team will get back to you."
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
          "We couldn't submit your message. Please try again or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-[#DCE2E3] bg-white px-4 py-3 text-sm text-[#14243D] placeholder:text-[#9AA6AC] outline-none transition focus:border-[#367F91] focus:ring-2 focus:ring-[#367F91]/15";

  const labelClassName =
    "mb-2 block text-sm font-semibold text-[#263F59]";

  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      <Header activePath="/contact" />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#14243D]">
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#367F91]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#263F59]/60 blur-3xl" />

        <PageContainer className="relative py-20 text-center sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B8D9DE]">
            <MessageCircle size={15} />
            We're Here to Help
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's Talk About
            <span className="block text-[#78B5C0]">
              Your Next Journey
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#D6E0E7] sm:text-lg">
            Have a question about a destination or tour package?
            Send us a message or contact our team directly.
          </p>
        </PageContainer>
      </section>

      <PageContainer className="py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Contact information */}
          <section>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#367F91]">
              Contact Information
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14243D]">
              Get in Touch
            </h2>

            <p className="mt-4 leading-7 text-[#53616A]">
              Choose the contact method that works best for you.
              You can email us, message us on WhatsApp, or submit
              the inquiry form.
            </p>

            <div className="mt-8 space-y-5">
              {/* Email */}
              <div className="group rounded-2xl border border-[#DCE2E3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#14243D]/5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91] transition-colors group-hover:bg-[#367F91] group-hover:text-white">
                    <Mail size={21} />
                  </div>

                  <h3 className="font-bold text-[#14243D]">
                    Email Us
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  {emailAddresses.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block break-all text-sm font-medium text-[#367F91] transition-colors hover:text-[#14243D]"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              {/* WhatsApp */}
              <div className="group rounded-2xl border border-[#DCE2E3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#14243D]/5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91] transition-colors group-hover:bg-[#367F91] group-hover:text-white">
                    <MessageCircle size={21} />
                  </div>

                  <h3 className="font-bold text-[#14243D]">
                    WhatsApp
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  {whatsappNumbers.map((number) => (
                    <a
                      key={number.link}
                      href={`https://wa.me/${number.link}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-[#367F91] transition-colors hover:text-[#14243D]"
                    >
                      <Phone size={15} />
                      {number.display}
                    </a>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="group rounded-2xl border border-[#DCE2E3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#14243D]/5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9E5DB] text-[#A77E5A]">
                    <MapPin size={21} />
                  </div>

                  <h3 className="font-bold text-[#14243D]">
                    Location
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-6 text-[#53616A]">
                  Contact us by email or WhatsApp for location and
                  meeting information.
                </p>
              </div>
            </div>
          </section>

          {/* Contact form */}
          <section className="rounded-3xl border border-[#DCE2E3] bg-white p-6 shadow-sm sm:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#367F91]">
                Send an Inquiry
              </p>

              <h2 className="mt-3 text-2xl font-bold text-[#14243D] sm:text-3xl">
                How Can We Help?
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#53616A]">
                Complete the form below and our team will receive
                your message.
              </p>
            </div>

            {successMessage && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-[#B8D9DE] bg-[#EAF2F3] p-4 text-sm leading-6 text-[#245E6C]"
              >
                <CheckCircle2
                  className="mt-0.5 shrink-0"
                  size={19}
                />
                {successMessage}
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className={labelClassName}
                  >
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
                  <label
                    htmlFor="contact-email"
                    className={labelClassName}
                  >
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
                <label
                  htmlFor="contact-phone"
                  className={labelClassName}
                >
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
                <label
                  htmlFor="contact-subject"
                  className={labelClassName}
                >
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
                <label
                  htmlFor="contact-message"
                  className={labelClassName}
                >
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

                <p className="mt-2 text-right text-xs text-[#89969D]">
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

              <p className="text-center text-xs leading-5 text-[#89969D]">
                Your inquiry will be submitted securely through
                the TourFlow contact service.
              </p>
            </form>
          </section>
        </div>
      </PageContainer>

      <Footer />
    </div>
  );
}

export default ContactPage;
