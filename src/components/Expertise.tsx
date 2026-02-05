import { Link } from "react-router";

const Expertise = () => {
  
  return (
    <>
      <section className="section pricing__v2" id="expertise">
        <div className="container">
          {/* Section Header */}
          <div className="row mb-5">
            <div className="col-md-6 mx-auto text-center">
              <span
                className="subtitle text-uppercase mb-3"
                data-aos="fade-up"
                data-aos-delay="0"
              >
                Our Expertise
              </span>
              <h2
                className="mb-3"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                Evidence-Based Solutions for Sustainable Development
              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="200"
              >
                We partner with governments, development agencies, and institutions
                to design, implement, and evaluate policies and programs that
                create lasting impact.
              </p>
            </div>
          </div>

          <div className="row">
            {/* Left Card */}
            <div
              className="col-md-4 mb-4 mb-md-0"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="p-5 rounded-4 price-table h-100">
                <h3>Our Approach</h3>
                <p>
                  Every engagement is tailored to the client’s context,
                  institutional capacity, and development objectives.
                </p>

                <ul className="list-unstyled d-flex flex-column gap-3 mt-4">
                  <li className="d-flex gap-2 align-items-start">
                    <span className="icon rounded-circle position-relative mt-1">
                      <i className="bi bi-check"></i>
                    </span>
                    <span>Context-specific research and diagnostics</span>
                  </li>
                  <li className="d-flex gap-2 align-items-start">
                    <span className="icon rounded-circle position-relative mt-1">
                      <i className="bi bi-check"></i>
                    </span>
                    <span>Stakeholder-driven and inclusive processes</span>
                  </li>
                  <li className="d-flex gap-2 align-items-start">
                    <span className="icon rounded-circle position-relative mt-1">
                      <i className="bi bi-check"></i>
                    </span>
                    <span>Actionable recommendations and implementation support</span>
                  </li>
                </ul>

                <div className="mt-4">
                  <Link to='/contact' className="btn">
                    Discuss a Project
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div
              className="col-md-8"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="p-5 rounded-4 price-table popular h-100">
                <div className="row">
                  <div className="col-md-6">
                    <h3 className="mb-3">Core Service Areas</h3>
                    <p>
                      Our multidisciplinary expertise enables us to support
                      institutions across the full project lifecycle. We partner with governments, development agencies, and institutions to design, implement, and evaluate policies and programs that create lasting impact. With over 15 years of experience, NEMDEC has become a trusted partner for governments, development agencies, and private organizations. 




                    </p>
                  </div>

                  <div className="col-md-6 pricing-features">
                    <h4 className="text-uppercase fw-bold mb-3">
                      Key Domains
                    </h4>
                    <ul className="list-unstyled d-flex flex-column gap-3">
                      <li className="d-flex gap-2 align-items-start mb-0">
                        <span className="icon rounded-circle position-relative mt-1">
                          <i className="bi bi-check"></i>
                        </span>
                        <span>Governance & Public Policy Advisory</span>
                      </li>
                      <li className="d-flex gap-2 align-items-start mb-0">
                        <span className="icon rounded-circle position-relative mt-1">
                          <i className="bi bi-check"></i>
                        </span>
                        <span>Planning, Monitoring & Evaluation (PME)</span>
                      </li>
                      <li className="d-flex gap-2 align-items-start mb-0">
                        <span className="icon rounded-circle position-relative mt-1">
                          <i className="bi bi-check"></i>
                        </span>
                        <span>Agribusiness & Rural Development</span>
                      </li>
                      <li className="d-flex gap-2 align-items-start mb-0">
                        <span className="icon rounded-circle position-relative mt-1">
                          <i className="bi bi-check"></i>
                        </span>
                        <span>Institutional Development & Capacity Building</span>
                      </li>
                      <li className="d-flex gap-2 align-items-start mb-0">
                        <span className="icon rounded-circle position-relative mt-1">
                          <i className="bi bi-check"></i>
                        </span>
                        <span>Engineering, Infrastructure & Feasibility Studies</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Expertise;
