
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSending(true);
    setStatus("");

    try {
      await emailjs.send(
        "shirisha_1606200",
        "template_44icinn",
        {
          from_name: name,
          from_email: email,
          message: message,
        },
        "3x4A3cSaHZ679JDy0"
      );

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-eyebrow">
            <span className="gold-star">✦</span>
            LET'S CONNECT
          </span>

          <h2>
            Have a project in <span>mind?</span>
          </h2>

          <p>
            I'm always open to discussing new projects, creative ideas,
            and opportunities to build something meaningful.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Let's create something extraordinary.</h3>

            <p>
              Whether you have an idea, an opportunity, or simply want
              to connect, I'd love to hear from you.
            </p>

            <div className="contact-detail">
              <span className="contact-icon">✉</span>
              <div>
                <small>Email</small>
                <a href="mailto:shirisha.studio02@gmail.com">
                  shirisha.studio02@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">⌖</span>
              <div>
                <small>Location</small>
                <span>India</span>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                in <span>↗</span>
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                GH <span>↗</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                placeholder="Tell me about your idea..."
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
              />
            </div>

            {status === "success" && (
              <p className="contact-status success">
                Your message has been sent successfully! Thank you for reaching out.
              </p>
            )}

            {status === "error" && (
              <p className="contact-status error">
                Sorry, your message could not be sent. Please try again.
              </p>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"}
              {!sending && <span>➜</span>}
            </button>
          </motion.form>
        </div>
      </div>

      <style>{`
        .contact-section {
          padding: 110px 8%;
          background: #0B0B0B;
          color: #E9E2D8;
        }

        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .contact-heading {
          max-width: 720px;
          margin-bottom: 65px;
        }

        .contact-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #C6A15B;
          font-size: 12px;
          letter-spacing: 3px;
          margin-bottom: 22px;
        }

        .gold-star {
          font-size: 17px;
        }

        .contact-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(38px, 5vw, 62px);
          font-weight: 500;
          line-height: 1.15;
          margin-bottom: 20px;
        }

        .contact-heading h2 span {
          color: #C6A15B;
          font-style: italic;
        }

        .contact-heading p,
        .contact-info > p {
          color: #807A76;
          font-size: 15px;
          line-height: 1.9;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 70px;
          align-items: start;
        }

        .contact-info h3 {
          font-family: 'Playfair Display', serif;
          font-size: 29px;
          font-weight: 500;
          line-height: 1.4;
          margin-bottom: 17px;
        }

        .contact-info > p {
          margin-bottom: 35px;
        }

        .contact-detail {
          display: flex;
          align-items: center;
          gap: 17px;
          margin-bottom: 25px;
        }

        .contact-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #C6A15B;
          background: #242121;
          border: 1px solid rgba(198, 161, 91, 0.2);
          border-radius: 12px;
          font-size: 22px;
        }

        .contact-detail div {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .contact-detail small {
          color: #807A76;
          font-size: 12px;
        }

        .contact-detail a,
        .contact-detail div > span {
          color: #E9E2D8;
          font-size: 14px;
        }

        .contact-socials {
          display: flex;
          gap: 14px;
          margin-top: 35px;
        }

        .contact-socials a {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          color: #C6A15B;
          background: #242121;
          border: 1px solid rgba(198, 161, 91, 0.2);
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .contact-socials a span {
          font-size: 12px;
        }

        .contact-socials a:hover {
          color: #0B0B0B;
          background: #C6A15B;
          transform: translateY(-4px);
        }

        .contact-form {
          padding: 35px;
          background: #242121;
          border: 1px solid rgba(198, 161, 91, 0.17);
          border-radius: 18px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin-bottom: 23px;
        }

        .form-group label {
          color: #E9C98B;
          font-size: 13px;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 15px 16px;
          color: #E9E2D8;
          background: #0B0B0B;
          border: 1px solid rgba(198, 161, 91, 0.2);
          border-radius: 9px;
          outline: none;
          resize: vertical;
          transition: border 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: #C6A15B;
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: #807A76;
        }

        .contact-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px 25px;
          color: #0B0B0B;
          background: linear-gradient(135deg, #E9C98B, #C6A15B);
          border: none;
          border-radius: 8px;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .contact-submit:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(198, 161, 91, 0.2);
        }

        .contact-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .contact-status {
          margin-bottom: 18px;
          font-size: 14px;
          line-height: 1.7;
        }

        .contact-status.success {
          color: #E9C98B;
        }

        .contact-status.error {
          color: #e6a09a;
        }

        @media (max-width: 800px) {
          .contact-section {
            padding: 80px 6%;
          }

          .contact-content {
            grid-template-columns: 1fr;
            gap: 45px;
          }
        }

        @media (max-width: 480px) {
          .contact-form {
            padding: 22px;
          }
        }
      `}</style>
    </section>
  );
}

export default Contact;
