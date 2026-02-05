import { Link } from "react-router";

const Hero = () => {
  return (
    <>
      <section className="hero__v6 section" id="home">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="row">
                <div className="col-lg-11">
                  <span
                    className="hero-subtitle text-uppercae"
                    data-aos="fade-up"
                    data-aos-delay="0"
                  >
                    Nepal Engineering, Management & Development Consultancy (NEMDEC)
                  </span>
                  <h1
                    className="hero-title mb-3"
                    data-aos="fade-up"
                    data-aos-delay="100"
                  >
                    Driving Policy, Planning & Development for a Better Nepal
                  </h1>
                  {/* <p
                    className="hero-description mb-4 mb-lg-5"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    Experience the future of finance with our secure, efficient,
                    and user-friendly financial services.
                  </p> */}
                  <div
                    className="cta d-flex gap-2 mb-4 mb-lg-5"
                    data-aos="fade-up"
                    data-aos-delay="300"
                  >
                    <Link className="btn" to="#">
                      Partner with us
                    </Link>
                    <Link className="btn btn-white-outline" to="/about">
                      Learn More About NEMDEC 
                      <svg
                        className="lucide lucide-arrow-up-right"
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 7h10v10"></path>
                        <path d="M7 17 17 7"></path>
                      </svg>
                    </Link>
                  </div>
                  <div
                    className="logos mb-4"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    <span className="logos-title text-uppecase mb-4 d-block">
                      Trusted by Government, UN Agencies & Development Partners
                    </span>
                    <div className="logos-images d-flex gap-4 align-items-center">
                      <img
                        className="img-fluid js-img-to-inline-svg"
                        src="https://upload.wikimedia.org/wikipedia/commons/2/23/Emblem_of_Nepal.svg"
                        alt="Company 1"
                        style={{ width: "50px" }}
                      />
                      <img
                        className="img-fluid js-img-to-inline-svg"
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAZ0uRok4FOf7llJ5GMGGOYHp3Yr0C9Tbkzg&s"
                        alt="Company 2"
                        style={{ width: "70px" }}
                      />
                      <img
                        className="img-fluid js-img-to-inline-svg"
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Asian_Development_Bank_logo.svg/2048px-Asian_Development_Bank_logo.svg.png"
                        alt="Company 3"
                        style={{ width: "50px" }}
                      />
                         <img
                        className="img-fluid js-img-to-inline-svg"
                        src="https://upload.wikimedia.org/wikipedia/commons/2/23/Emblem_of_Nepal.svg"
                        alt="Company 1"
                        style={{ width: "50px" }}
                      />
                      <img
                        className="img-fluid js-img-to-inline-svg"
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/FAO_logo.svg/500px-FAO_logo.svg.png?20220706225554"
                        alt="Company 2"
                        style={{ width: "60px" }}
                      />
                      <img
                        className="img-fluid js-img-to-inline-svg"
                        src="https://cdn.wfp.org/guides/ui/v1.0.0/assets/logos/standard/en/wfp-logo-standard-blue-en.png"
                        alt="Company 3"
                        style={{ width: "80px" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-img">
                <img
                  className="img-card img-fluid"
                  src="https://assets-api.kathmandupost.com/thumb.php?src=https://assets-cdn.kathmandupost.com/uploads/source/news/2023/opinion/leadShutterstock1769145530-1685549421.jpg&w=900&height=601"
                  alt="Image card"
                  data-aos="fade-down"
                  data-aos-delay="600"
                />
                <img
                  className="img-main img-fluid rounded-4"
                  src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/8f/42/c6/manang.jpg?w=1400&h=1400&s=1"
                  alt="Hero Image"
                  data-aos="fade-in"
                  data-aos-delay="500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
