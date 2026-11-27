import { useState } from "react";

const initialStatus = { type: "", message: "" };

export default function Contact() {
  const [status, setStatus] = useState(initialStatus);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus(initialStatus);
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const apiBaseUrl = (
      import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
    ).replace(/\/+$/, "");

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setStatus({
          type: "error",
          message:
            response.status === 422
              ? "Please check each field and enter a valid email address."
              : "We could not send your message right now. Please try again later.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: "Thanks for reaching out. Your message has been received.",
      });
      form.reset();
    } catch {
      setStatus({
        type: "error",
        message:
          "We could not connect to Fitmeya. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <section className="page-hero contact-hero">
        <div className="container page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            We&apos;re listening
          </p>
          <h1>
            Good things start
            <br />
            <span>with a hello.</span>
          </h1>
          <p className="page-hero-description">
            Have a question or a thought to share? Send us a note. We&apos;d be
            happy to hear from you.
          </p>
        </div>
      </section>

      <section className="contact-section section-space">
        <div className="container contact-layout">
          <aside className="contact-details">
            <p className="eyebrow section-eyebrow">Get in touch</p>
            <h2>Let&apos;s start a conversation.</h2>
            <p>
              Fitmeya is taking shape. Use the form to share a question,
              suggestion, or simply say hello.
            </p>
            <div className="contact-detail-block">
              <span className="contact-detail-icon" aria-hidden="true">
                @
              </span>
              <div>
                <span className="contact-detail-label">Email</span>
                <span className="contact-detail-value">Contact details coming soon</span>
              </div>
            </div>
            <div className="contact-detail-block">
              <span className="contact-detail-icon" aria-hidden="true">
                +
              </span>
              <div>
                <span className="contact-detail-label">A note from us</span>
                <span className="contact-detail-value">
                  Your message helps shape what Fitmeya becomes.
                </span>
              </div>
            </div>
            <div className="contact-side-note">
              <span className="contact-side-line" />
              <span>Thank you for being here at the beginning.</span>
            </div>
          </aside>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <span className="form-step">01</span>
              <div>
                <h2>Send us a message</h2>
                <p>All fields are required.</p>
              </div>
            </div>

            <div className="form-row">
              <label className="form-field">
                <span>Your name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  maxLength="100"
                  placeholder="e.g. Alex Morgan"
                  required
                />
              </label>
              <label className="form-field">
                <span>Email address</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength="254"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>

            <label className="form-field">
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                maxLength="200"
                placeholder="What would you like to talk about?"
                required
              />
            </label>

            <label className="form-field">
              <span>Your message</span>
              <textarea
                name="message"
                rows="5"
                maxLength="5000"
                placeholder="Write your message here..."
                required
              />
              <small>Up to 5,000 characters</small>
            </label>

            {status.message && (
              <p
                className={`form-status form-status-${status.type}`}
                role={status.type === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {status.message}
              </p>
            )}

            <button className="button form-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send message"}
              <span aria-hidden="true">&rarr;</span>
            </button>
            <p className="form-privacy-note">
              Your details are used only to respond to your message.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
