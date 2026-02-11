/**
 * Contact Page — studio info + enquiry form.
 */
import { useState } from "react";
import { submitEnquiry } from "../api";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      await submitEnquiry(form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <div className="contact-page page-enter">
      {/* Content — starts right below navbar */}
      <section className="section contact-page__main">
        <div className="container">
          <div className="contact-grid">
            {/* Info column */}
            <div className="contact-info">
              <h3>Studio Information</h3>
              <div className="gold-line" />

              <div className="contact-info__block">
                <span className="contact-info__label">Head Architect</span>
                <p>Ar. Prashant Ambilkar</p>
              </div>

              <div className="contact-info__block">
                <span className="contact-info__label">Address</span>
                <p>
                  Shop No. Gb-08, Shopping Center
                  <br />
                  Indraprastha Phase-2, Raipura
                  <br />
                  Raipur, Chhattisgarh
                </p>
              </div>

              <div className="contact-info__block">
                <span className="contact-info__label">Email</span>
                <p>
                  <a href="mailto:ar.prashant01@gmail.com">
                    ar.prashant01@gmail.com
                  </a>
                </p>
              </div>

              <div className="contact-info__block">
                <span className="contact-info__label">Phone</span>
                <p>
                  <a href="tel:+919479131777">+91 94791 31777</a>
                </p>
              </div>

              <div className="contact-info__block">
                <span className="contact-info__label">Working Hours</span>
                <p>
                  Monday — Saturday
                  <br />
                  10:00 AM — 7:00 PM
                </p>
              </div>
            </div>

            {/* Form column */}
            <div className="contact-form-wrap">
              <h3>Send an Enquiry</h3>
              <div className="gold-line" />

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-input"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project…"
                    rows={5}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact-form__submit"
                  disabled={submitting}
                >
                  {submitting ? "Sending…" : "Send Enquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Toast feedback */}
      {status && (
        <div
          className={`toast ${status === "success" ? "toast-success" : "toast-error"}`}
        >
          {status === "success"
            ? "✓ Your enquiry has been sent. We'll be in touch soon."
            : "✗ Something went wrong. Please try again."}
        </div>
      )}
    </div>
  );
}
