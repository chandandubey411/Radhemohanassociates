import { useState } from "react";
import MapPlaceholder from "../components/shared/MapPlaceholder";
import Toast from "../components/shared/Toast";

/**
 * Contact page
 * - Accessible form with frontend validation
 * - Map placeholder (loads iframe only on toggle)
 * - Business info + CTA
 * - Submits to Web3Forms endpoint
 */

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
// Your access key (you provided this)
const WEB3FORMS_ACCESS_KEY = "1a71a1e8-a169-4681-909c-0495674fb4d1";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    // honeypot field (should remain empty) to reduce bot spam
    botcheck: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.email.trim()) {
      e.email = "Please enter your email";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      e.email = "Please enter a valid email";
    }
    if (!form.phone.trim()) {
      e.phone = "Please enter a phone number";
    } else if (!/^[0-9+\-\s]{7,15}$/.test(form.phone)) {
      e.phone = "Please enter a valid phone";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      e.message = "Message must be at least 10 characters";
    }
    // botcheck should be empty
    if (form.botcheck && form.botcheck.trim().length > 0) {
      e.botcheck = "Bot detected";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    // run validation first
    if (!validate()) {
      // focus the first error field for accessibility
      const first = Object.keys(errors || {})[0];
      if (first) document.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Website contact from ${form.name || "visitor"}`,
        // optional: include replyto so Web3Forms knows which email to reply to
        replyto: form.email,
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
        source: typeof window !== "undefined" ? window.location.href : "website",
      };

      // send JSON body (Web3Forms accepts JSON POST)
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data && (data.success || data.message === "Form submitted successfully" || data.message)) {
        setForm({ name: "", email: "", phone: "", message: "", botcheck: "" });
        setErrors({});
        setToastOpen(true);
      } else {
        // Web3Forms returns helpful message in `message` or `error`
        let errMsg = "Failed to send message. Please try again later.";
        if (data) {
          if (data.error) errMsg = data.error;
          else if (data.message) errMsg = data.message;
        }
        console.error("Web3Forms error", res.status, res.statusText, data);
        alert(errMsg);
      }
    } catch (err) {
      console.error("Contact submit failed", err);
      alert("Failed to send message. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-serif text-navy">Get in Touch</h1>
        <p className="text-gray-600 mt-2 max-w-2xl">
          We’re here to help — whether you want to list a property, book a viewing,
          or just ask a question. Fill the form below or reach out directly.
        </p>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left column - contact card */}
        <aside className="md:col-span-1 space-y-6">
          <div className="bg-white rounded-xl2 shadow-soft p-6">
            <h2 className="text-xl font-semibold text-navy">Office</h2>
            <p className="text-gray-600 mt-2">
              Radhe Mohan Associates<br />
              512, 2nd Floor, Niti Khand 3<br />
              Opp D Mall, Indirapuram, Ghaziabad 201014
            </p>

            <div className="mt-4 space-y-2">
              <a className="inline-block text-sm" href="tel:9818900012">📞 9818900012</a><br />
              <a className="inline-block text-sm" href="mailto:associatesradhemohan@gmail.com">✉️ associatesradhemohan@gmail.com</a>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-700">Business Hours</h3>
              <p className="text-sm text-gray-500 mt-1">Mon - Sat: 9:30 AM - 7:00 PM</p>
              <p className="text-sm text-gray-500">Sun: By appointment</p>
            </div>

            <div className="mt-6 flex gap-3">
              <a href="/listings" className="px-4 py-2 bg-teal text-white rounded-lg">Browse Listings</a>
              <a href="/agents" className="px-4 py-2 border rounded-lg">Meet Agents</a>
            </div>
          </div>

          <div className="bg-white rounded-xl2 shadow-soft p-4">
            <h3 className="text-sm font-medium text-gray-700">Find us</h3>
            <p className="text-sm text-gray-500 mt-2">Interactive map below — click "Show Map" to load.</p>
            <div className="mt-4">
              <MapPlaceholder query="512, Indirapuram Ghaziabad" />
            </div>
          </div>
        </aside>

        {/* Right column - form */}
        <section className="md:col-span-2">
          <div className="bg-white rounded-xl2 shadow-soft p-6">
            <h2 className="text-xl font-semibold text-navy">Send a message</h2>
            <p className="text-gray-600 mt-2">Tell us about what you're looking for and we'll get back within 24 hours.</p>

            {/* NOTE: action + method updated for direct-post fallback to Web3Forms; but we intercept submit to run validation and post via fetch */}
            <form
              action={WEB3FORMS_URL}
              method="POST"
              className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
              onSubmit={handleSubmit}
              noValidate
            >
              {/* hidden helpers for direct form post fallback */}
              <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
              <input type="hidden" name="subject" value={`Website contact from ${form.name || "visitor"}`} />
              <input type="hidden" name="replyto" value={form.email} />

              {/* honeypot field (bots will fill this) */}
              <div style={{ display: "none" }} aria-hidden>
                <label htmlFor="botcheck">If you are human, leave this field blank</label>
                <input id="botcheck" name="botcheck" value={form.botcheck} onChange={handleChange("botcheck")} />
              </div>

              <div className="col-span-1">
                <label className="block text-sm font-medium text-gray-700" htmlFor="name">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none ${errors.name ? "border-red-400" : "border-gray-200"}`}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "error-name" : undefined}
                />
                {errors.name && <p id="error-name" className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none ${errors.email ? "border-red-400" : "border-gray-200"}`}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "error-email" : undefined}
                />
                {errors.email && <p id="error-email" className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700" htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none ${errors.phone ? "border-red-400" : "border-gray-200"}`}
                  aria-invalid={errors.phone ? "true" : "false"}
                  aria-describedby={errors.phone ? "error-phone" : undefined}
                />
                {errors.phone && <p id="error-phone" className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={form.message}
                  onChange={handleChange("message")}
                  className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none ${errors.message ? "border-red-400" : "border-gray-200"}`}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "error-message" : undefined}
                />
                {errors.message && <p id="error-message" className="mt-1 text-sm text-red-600">{errors.message}</p>}
              </div>

              <div className="col-span-1 md:col-span-2 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 bg-teal text-white rounded-lg shadow hover:bg-teal/90 disabled:opacity-60"
                  aria-disabled={submitting}
                >
                  {submitting ? "Sending..." : "Send message"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: "", email: "", phone: "", message: "", botcheck: "" });
                    setErrors({});
                  }}
                  className="px-4 py-2 border rounded-lg"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* small privacy note */}
          <p className="text-xs text-gray-500 mt-3">
            By contacting us you agree to our privacy policy. We’ll only use your details to respond to your enquiry.
          </p>
        </section>
      </div>

      {/* Toast */}
      <Toast show={toastOpen} onClose={() => setToastOpen(false)}>
        Message sent! We will contact you shortly.
      </Toast>
    </div>
  );
}
