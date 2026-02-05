const teamMembers: any[] = [
  {
    name: "Mr. Kul Prasad Niraula",
    role: "Chairperson & Director, Financial Management",
    delay: 200,
    photo:
      "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
  },
  {
    name: "Mr. Ramesh Bhandari",
    role: "Director, Enterprise & Economic Development",
    delay: 300,
    photo:
      "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
  },
  {
    name: "Mr. Dipendra S. Ghimire",
    role: "Executive Director, Economic Development",
    delay: 400,
    photo:
      "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
  },
  {
    name: "Mr. Bijaya Raj Pant",
    role: "Director, Programme",
    delay: 500,
    photo:
      "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
  },
  {
    name: "Ms. Puspa Pandey",
    role: "Associate Director, Financial Management",
    delay: 600,
    photo:
      "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
  },
  {
    name: "Mr. Santosh Dhakal",
    role: "Manager, Admin & Public Relations",
    delay: 700,
    photo:
      "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
  },
  {
    name: "Mr. Purusottam Ghimire",
    role: "Survey, Research & Monitoring Expert",
    delay: 800,
    photo:
      "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
  },
];
const Team = () => {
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
                Our Team
              </span>
              <h2
                className="mb-3"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                Experts Behind NEMDEC's Mission

              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="200"
              >
                NEMDEC is powered by a diverse team of governance specialists, engineers, managers, economists, and researchers. Our leadership and dedicated professionals combine decades of experience to deliver impactful and sustainable solutions nationwide.


              </p>
            </div>
          </div>
  <div className="row g-4 justify-content-center">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="col-sm-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay={member.delay}
            >
              <div
                style={{
                  height: "100%",
                  background: "#ffffff",
                  borderRadius: "18px",
                  padding: "32px 24px",
                  textAlign: "center",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 18px 45px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 30px rgba(0,0,0,0.05)";
                }}
              >
                <img
                  src={member.photo}
                  alt={member.name}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    border: "4px solid #e9ecef",
                    marginBottom: "18px",
                    filter: "grayscale(30%)",
                  }}
                />

                <h5
                  style={{
                    fontSize: "16.5px",
                    fontWeight: 600,
                    color: "#212529",
                    marginBottom: "6px",
                  }}
                >
                  {member.name}
                </h5>

                <p
                  style={{
                    fontSize: "13.5px",
                    color: "#6c757d",
                    lineHeight: "1.5",
                    margin: 0,
                  }}
                >
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>
    </>
  );
};

export default Team;
