const Faq = () => {
  return (
    <>
      <section className="section faq__v2" id="faq">
        <div className="container">
          {/* Section Header */}
          <div className="row mb-4">
            <div className="col-md-6 col-lg-7 mx-auto text-center">
              <span
                className="subtitle text-uppercase mb-3"
                data-aos="fade-up"
                data-aos-delay="0"
              >
                FAQ
              </span>
              <h2
                className="h2 fw-bold mb-3"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                Frequently Asked Questions
              </h2>
              <p data-aos="fade-up" data-aos-delay="200">
                Learn more about our consulting services, expertise, and how
                NEMDEC supports government, development partners, and private
                sector organizations in achieving impactful results.
              </p>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="row">
            <div className="col-md-8 mx-auto" data-aos="fade-up" data-aos-delay="300">
              <div className="faq-content">
                <div
                  className="accordion custom-accordion"
                  id="accordionPanelsStayOpenExample"
                >
                  {/* FAQ 1 */}
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faqOne"
                        aria-expanded="true"
                        aria-controls="faqOne"
                      >
                        What services does NEMDEC provide?
                      </button>
                    </h2>
                    <div
                      id="faqOne"
                      className="accordion-collapse collapse show"
                    >
                      <div className="accordion-body">
                        NEMDEC provides professional consulting services in
                        agribusiness and value chain development, access to
                        finance, governance and policy advisory, institutional
                        capacity development, surveys and research, spatial and
                        evidence-based planning, monitoring and evaluation, and
                        project management. Our services are tailored to meet
                        the needs of governments, development partners, NGOs,
                        and private sector clients.
                      </div>
                    </div>
                  </div>

                  {/* FAQ 2 */}
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faqTwo"
                        aria-expanded="false"
                        aria-controls="faqTwo"
                      >
                        Who are your main clients?
                      </button>
                    </h2>
                    <div
                      id="faqTwo"
                      className="accordion-collapse collapse"
                    >
                      <div className="accordion-body">
                        Our clients include Government of Nepal ministries,
                        provincial and local governments, UN agencies such as
                        UNDP, UNICEF, WFP, and UNCDF, international and national
                        NGOs, bilateral and multilateral development partners,
                        and private sector organizations. We have over 15 years
                        of experience delivering impactful advisory and
                        research-based services.
                      </div>
                    </div>
                  </div>

                  {/* FAQ 3 */}
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faqThree"
                        aria-expanded="false"
                        aria-controls="faqThree"
                      >
                        How experienced is the NEMDEC team?
                      </button>
                    </h2>
                    <div
                      id="faqThree"
                      className="accordion-collapse collapse"
                    >
                      <div className="accordion-body">
                        NEMDEC has a strong core team of full-time professionals
                        with expertise in governance, economics, engineering,
                        management, and development planning. In addition, we
                        collaborate with a pool of over 30 highly qualified
                        specialists in agribusiness, environment, statistics,
                        public health, and infrastructure planning, allowing us
                        to mobilize appropriate expertise for each assignment.
                      </div>
                    </div>
                  </div>

                  {/* FAQ 4 */}
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faqFour"
                        aria-expanded="false"
                        aria-controls="faqFour"
                      >
                        Where does NEMDEC operate?
                      </button>
                    </h2>
                    <div
                      id="faqFour"
                      className="accordion-collapse collapse"
                    >
                      <div className="accordion-body">
                        NEMDEC is based in Imadol, Lalitpur, Nepal, and operates
                        across all provinces and local governments of the
                        country. We have successfully delivered projects in
                        diverse geographic and governance contexts, including
                        rural, urban, and federal systems.
                      </div>
                    </div>
                  </div>

                  {/* FAQ 5 */}
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faqFive"
                        aria-expanded="false"
                        aria-controls="faqFive"
                      >
                        Does NEMDEC provide long-term support and project management?
                      </button>
                    </h2>
                    <div
                      id="faqFive"
                      className="accordion-collapse collapse"
                    >
                      <div className="accordion-body">
                        Yes. In addition to short-term studies and assessments,
                        NEMDEC provides long-term project management,
                        monitoring, evaluation, and institutional
                        capacity-building support. Our quality assurance
                        mechanisms ensure professional standards, and we remain
                        engaged with clients to support sustainable and
                        measurable development outcomes.
                      </div>
                    </div>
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

export default Faq;
