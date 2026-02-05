import { Link } from "react-router";
import { Bounce, toast } from "react-toastify";

const Footer = () => {
  const showCareerAlert = () => {
    toast.error("We are not currently hiring.", {
      position: "bottom-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  return (
    <>
      <footer className="footer pt-5 pb-5" style={{ cursor: "pointer" }}>
        <div className="container">
          <div className="row mb-5 pb-4 align-items-center">
            <div className="col-md-8">
              <h2 className="fs-5 mb-1">Let’s Work Together</h2>
              <p className="mb-0 text-muted">
                Interested in collaborating or learning more about our services?
                Our team is ready to support your next initiative.
              </p>
            </div>

            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <a
                href="mailto:nemdec.nepal@gmail.com"
                className="fw-medium text-decoration-underline text-primary"
              >
                Email Us
              </a>
            </div>
          </div>

          <div className="row justify-content-between mb-5 g-xl-5">
            <div className="col-md-4 mb-5 mb-lg-0">
              <h3 className="mb-3" style={{ textDecoration: "underline" }}>
                About
              </h3>
              <p className="mb-4">
                Nepal Engineering, Management and Development Consultancy
                (NEMDEC) is a research-based consulting firm established in
                2009. We provide technical assistance in governance, public
                policy, agribusiness, planning, monitoring, evaluation, and
                institutional development with a focus on sustainable social,
                economic, and environmental growth.
              </p>
            </div>
            <div className="col-md-7">
              <div className="row g-2">
                <div className="col-md-6 col-lg-4 mb-4 mb-lg-0">
                  <h3 className="mb-3">Company</h3>
                  <ul className="list-unstyled">
                    <li>
                      <Link to="/about" style={{ color: "#535353" }}>
                        About
                      </Link>
                    </li>
                    <li>
                      <Link to="/team" style={{ color: "#535353" }}>
                        Team
                      </Link>
                    </li>
                    <li>
                      <Link to="/gallery" style={{ color: "#535353" }}>
                        Gallery
                      </Link>
                    </li>
                    <li>
                      <Link to="/testimonial" style={{ color: "#535353" }}>
                        Testimonial
                      </Link>
                    </li>
                    <li>
                      <a
                        onClick={() => showCareerAlert()}
                        style={{ color: "#535353" }}
                      >
                        Careers{" "}
                        <span className="badge ms-1">We're not hiring</span>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="col-md-6 col-lg-4 mb-4 mb-lg-0">
                  <h3 className="mb-3">Work</h3>
                  <ul className="list-unstyled">
                     <li>
                      <Link to="/project" style={{ color: "#535353" }}>
                        Projects
                      </Link>
                    </li>
                    <li>
                      <Link to="/service" style={{ color: "#535353" }}>
                        Services
                      </Link>
                    </li>
                     <li>
                      <Link to="/profile" style={{ color: "#535353" }}>
                        Profile
                      </Link>
                    </li>
                     <li>
                      <Link to="/faq" style={{ color: "#535353" }}>
                        FAQ
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="col-md-6 col-lg-4 mb-4 mb-lg-0 quick-contact">
                  <h3 className="mb-3">Contact</h3>
                  <p className="d-flex mb-3">
                    <i className="bi bi-geo-alt-fill me-3"></i>
                    <span>Mahalaxmi, Imadol</span>
                  </p>
                  <a
                    className="d-flex mb-3"
                    href="mailto:nemdec.nepal@gmail.com"
                    style={{ color: "#535353" }}
                  >
                    <i className="bi bi-envelope-fill me-3"></i>
                    <span>nemdec.nepal@gmail.com</span>
                  </a>
                  <a
                    className="d-flex mb-3"
                    href="tel:+9779841918607"
                    style={{ color: "#535353" }}
                  >
                    <i className="bi bi-telephone-fill me-3"></i>
                    <span>+977 9841-91-8607</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        <div className="row credits pt-3 border-top">
  <div className="col-12 col-xl-6 text-center text-xl-start mb-2 mb-xl-0">
    <p className="mb-0 small text-muted">
      © {new Date().getFullYear()} <strong>NEMDEC</strong>. All rights reserved.
    </p>
  </div>

  <div className="col-12 col-xl-6 d-flex justify-content-center justify-content-xl-end">
    <p className="mb-0 small text-muted">
      Designed & Developed by{" "}
      <a
        href="https://www.linkedin.com/in/ayunirx/"
        target="_blank"
        rel="noopener noreferrer"
        className="fw-semibold text-decoration-underline"
        style={{ color: "#198754" }} // bootstrap success green
      >
        Ayush Niraula
      </a>
    </p>
  </div>
</div>

        </div>
      </footer>
    </>
  );
};

export default Footer;
