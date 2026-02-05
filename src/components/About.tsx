const About = () => {
  return (
    <>
      <section className="about__v4 section" id="about">
        <div className="container">
          <div className="row">
            <div className="col-md-6 order-md-2">
              <div className="row justify-content-end">
                <div className="col-md-11 mb-4 mb-md-0">
                  <span
                    className="subtitle text-uppercase mb-3"
                    data-aos="fade-up"
                    data-aos-delay="0"
                  >
                    About us
                  </span>
                  <h2 className="mb-4" data-aos="fade-up" data-aos-delay="100">
                    Research-Based Consulting for Governance, Policy &
                    Development
                  </h2>
                  <div data-aos="fade-up" data-aos-delay="200">
                    <p>
                      Established in 2009, Nepal Engineering, Management and
                      Development Consultancy (NEMDEC) is a research-driven
                      consulting firm working at the intersection of governance,
                      public policy, agribusiness, and sustainable development.
                    </p>
                    <p>
                      We support governments, development agencies, and private
                      organizations by delivering evidence-based solutions in
                      planning, monitoring, evaluation, institutional
                      development, and capacity building. With a team of
                      experienced professionals and a strong national presence,
                      NEMDEC is dedicated to making policies, plans, and
                      programs more effective and impactful across Nepal.
                    </p>
                  </div>
                  <h4
                    className="small fw-bold mt-4 mb-3"
                    data-aos="fade-up"
                    data-aos-delay="300"
                  >
                    Key Values and Vision
                  </h4>
                  <ul
                    className="d-flex flex-row flex-wrap list-unstyled gap-3 features"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    <li className="d-flex align-items-center gap-2">
                      <span className="icon rounded-circle text-center">
                        <i className="bi bi-check"></i>
                      </span>
                      <span className="text">Innovation</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <span className="icon rounded-circle text-center">
                        <i className="bi bi-check"></i>
                      </span>
                      <span className="text">Sustainability</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <span className="icon rounded-circle text-center">
                        <i className="bi bi-check"></i>
                      </span>
                      <span className="text">Planning</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <span className="icon rounded-circle text-center">
                        <i className="bi bi-check"></i>
                      </span>
                      <span className="text">Transparency</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <span className="icon rounded-circle text-center">
                        <i className="bi bi-check"></i>
                      </span>
                      <span className="text">Empowerment</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <span className="icon rounded-circle text-center">
                        <i className="bi bi-check"></i>
                      </span>
                      <span className="text">Collaboration </span>
                    </li>
                   
                  
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="img-wrap position-relative">
                <img
                  className="img-fluid rounded-4"
                  src="https://thehimalayantimes.com/uploads/imported_images/wp-content/uploads/2016/10/Nepal_time-1.jpg"
                  alt="FreeBootstrap.net image placeholder"
                  data-aos="fade-up"
                  data-aos-delay="0"
                />
                <div
                  className="mission-statement p-4 rounded-4 d-flex gap-4"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <div className="mission-icon text-center rounded-circle">
                    <i className="bi bi-lightbulb fs-4"></i>
                  </div>
                  <div>
                    <h3 className="text-uppercase fw-bold">
                      Mission Statement
                    </h3>
                    <p className="fs-5 mb-0">
                      To strengthen Nepal’s governance, policy, and development processes by providing professional, research-based consulting services that are innovative, inclusive, and impactful.
                    </p>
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

export default About;
