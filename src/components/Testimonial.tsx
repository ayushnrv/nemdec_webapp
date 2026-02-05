
const Testimonial = () => {

  return (
    <><br /><br />
      <section className="section testimonials__v2" id="testimonials">
        <div className="container">
          {/* Section Header */}
          <div className="row mb-5">
            <div className="col-lg-6 mx-auto text-center">
              <span
                className="subtitle text-uppercase mb-3"
                data-aos="fade-up"
                data-aos-delay="0"
              >
                Testimonials
              </span>
              <h2
                className="mb-3"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                Trusted by Institutions and Communities
              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Perspectives from government officials, development partners,
                cooperatives, and community leaders who have worked with NEMDEC.
              </p>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div
            className="row g-4"
            data-masonry='{"percentPosition": true }'
          >
            {/* Testimonial 1 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
              <div className="testimonial rounded-4 p-4">
                <blockquote className="mb-3">
                  &ldquo;
                  NEMDEC’s research and planning support has helped our municipality
                  design effective local development programs. Their team brings
                  both technical expertise and strong commitment.
                  &rdquo;
                </blockquote>
                <div className="testimonial-author d-flex gap-3 align-items-center">
                 
                  <div className="lh-base">
                    <strong className="d-block">Ramesh Shrestha</strong>
                    <span>Municipal Officer</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <div className="testimonial rounded-4 p-4">
                <blockquote className="mb-3">
                  &ldquo;
                  With NEMDEC’s support in market linkage and value chain
                  development, our cooperative has been able to connect farmers
                  to larger markets and increase household income.
                  &rdquo;
                </blockquote>
                <div className="testimonial-author d-flex gap-3 align-items-center">
                  
                  <div className="lh-base">
                    <strong className="d-block">Sita Kumari Rai</strong>
                    <span>Chairperson, Farmers’ Cooperative</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
              <div className="testimonial rounded-4 p-4">
                <blockquote className="mb-3">
                  &ldquo;
                  Their training and capacity-building programs have empowered
                  our youth and community groups to take active roles in local
                  development initiatives.
                  &rdquo;
                </blockquote>
                <div className="testimonial-author d-flex gap-3 align-items-center">
                 
                  <div className="lh-base">
                    <strong className="d-block">Bikash Gurung</strong>
                    <span>Community Youth Leader</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 4 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="300">
              <div className="testimonial rounded-4 p-4">
                <blockquote className="mb-3">
                  &ldquo;
                  The feasibility studies and evaluations conducted by NEMDEC
                  have guided our projects toward sustainability and measurable
                  development results.
                  &rdquo;
                </blockquote>
                <div className="testimonial-author d-flex gap-3 align-items-center">
                 
                  <div className="lh-base">
                    <strong className="d-block">Anita Maharjan</strong>
                    <span>Program Coordinator, NGO Partner</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 5 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="400">
              <div className="testimonial rounded-4 p-4">
                <blockquote className="mb-3">
                  &ldquo;
                  Working with NEMDEC has been an enriching experience. Their
                  team combines professionalism with a deep understanding of
                  local contexts and needs.
                  &rdquo;
                </blockquote>
                <div className="testimonial-author d-flex gap-3 align-items-center">
                 
                  <div className="lh-base">
                    <strong className="d-block">Hari Bahadur Thapa</strong>
                    <span>Community Leader</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 6 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="500">
              <div className="testimonial rounded-4 p-4">
                <blockquote className="mb-3">
                  &ldquo;
                  NEMDEC’s monitoring and evaluation frameworks have helped ensure
                  accountability, transparency, and learning in our donor-funded
                  development projects.
                  &rdquo;
                </blockquote>
                <div className="testimonial-author d-flex gap-3 align-items-center">
                 
                  <div className="lh-base">
                    <strong className="d-block">Mina Karki</strong>
                    <span>Development Practitioner</span>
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

export default Testimonial;
