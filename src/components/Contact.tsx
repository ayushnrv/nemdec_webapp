import { useState } from "react";
import emailjs from "emailjs-com";
import { toast, Bounce } from "react-toastify";

/* ================================
   EmailJS CONFIG (FINAL)
================================ */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID; // ⛔ replace this only
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    if (!name || !email || !message) {
      toast.error("Please fill in all required fields.", {
        position: "bottom-right",
        transition: Bounce,
      });
      return;
    }

    setLoading(true);

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name,
          email,
          subject: subject || "New Contact Request - NEMDEC",
          message,
        },
        PUBLIC_KEY
      )
      .then(() => {
        toast.success("Message sent successfully!", {
          position: "bottom-right",
          transition: Bounce,
        });

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      })
      .catch(() => {
        toast.error("Failed to send message. Try again later.", {
          position: "bottom-right",
          transition: Bounce,
        });
      })
      .finally(() => setLoading(false));
  };

  return (
    <section className="section contact__v2" id="contact">
      <div className="container">
        {/* Header */}
        <div className="row mb-5">
          <div className="col-md-6 col-lg-7 mx-auto text-center">
            <span className="subtitle text-uppercase mb-3">Contact</span>
            <h2 className="h2 fw-bold mb-3">Get in Touch</h2>
            <p className="text-muted">
              Reach out to us for collaboration, project inquiries, or
              professional consulting support.
            </p>
          </div>
        </div>

        <div className="row">
          {/* Contact Info */}
          <div className="col-md-6">
            <div className="d-flex gap-4 flex-column">
              <div className="d-flex gap-3">
                <i className="bi bi-telephone fs-4"></i>
                <div>
                  <span className="d-block">Phone</span>
                  <strong>+977 9841-91-8607</strong>
                </div>
              </div>

              <div className="d-flex gap-3">
                <i className="bi bi-envelope fs-4"></i>
                <div>
                  <span className="d-block">Email</span>
                  <strong>nemdec.nepal@gmail.com</strong>
                </div>
              </div>

              <div className="d-flex gap-3">
                <i className="bi bi-geo-alt fs-4"></i>
                <div>
                  <span className="d-block">Address</span>
                  <strong>Mahalaxmi, Imadol, Lalitpur, Nepal</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="mb-2">Name *</label>
                <input
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="mb-2">Email *</label>
                <input
                  className="form-control"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="mb-2">Subject</label>
                <input
                  className="form-control"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-4">
                <label className="mb-2">Message *</label>
                <textarea
                  className="form-control"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                className="btn btn-primary fw-semibold"
                type="submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
