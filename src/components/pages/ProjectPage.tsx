
const projects = [
  {
    title: "Agribusiness Value Chain Development",
    description:
      "Strengthening farmer cooperatives and SMEs through market linkages and agribusiness planning.",
    image: "/1.jpg",
  },
  {
    title: "Rural Infrastructure Development",
    description:
      "Planning and supervision of sustainable rural road and irrigation projects.",
    image: "/2.jpg",
  },
  {
    title: "Public Policy & Governance Reform",
    description:
      "Evidence-based policy formulation and institutional strengthening initiatives.",
    image: "/3.jpg",
  },
  {
    title: "Monitoring & Evaluation System Design",
    description:
      "Designing robust M&E frameworks for donor-funded development programs.",
    image: "/4.jpg",
  },
  {
    title: "Baseline & Endline Surveys",
    description:
      "Large-scale socio-economic surveys using digital data collection tools.",
    image: "/5.jpg",
  },
  {
    title: "Urban Planning & Feasibility Studies",
    description:
      "Urban infrastructure planning and feasibility assessments for municipalities.",
    image: "/6.jpg",
  },
  {
    title: "Capacity Building Programs",
    description:
      "Training local governments and institutions on planning, finance, and governance.",
    image: "/7.jpg",
  },
  {
    title: "Climate Resilient Agriculture Project",
    description:
      "Promoting climate-smart agriculture practices in vulnerable communities.",
    image: "/8.jpg",
  },
  {
    title: "Enterprise Development Support",
    description:
      "Supporting startups and enterprises with business development services.",
    image: "/9.jpg",
  },
  {
    title: "Impact Evaluation Study",
    description:
      "Assessing social and economic impact of long-term development interventions.",
    image: "/10.jpg",
  },
  {
    title: "Digital Governance Initiative",
    description:
      "Implementing digital tools for transparent and efficient public service delivery.",
    image: "/11.jpg",
  },
];

const ProjectPage = () => {
  
  return (
    <>
    <br />
    <br />
      <section className="section services__v3" id="projects">
      <div className="container">
        {/* Section Header */}
        <div className="row mb-5">
          <div className="col-md-8 mx-auto text-center">
            <span
              className="subtitle text-uppercase mb-3"
              data-aos="fade-up"
            >
              Our Projects
            </span>
            <h2
              className="mb-3"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Delivering Impact Across Nepal
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
            >
              A selection of projects showcasing our expertise in research,
              governance, engineering, and capacity building.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="row g-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className="col-md-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="service-card rounded-4 h-100 shadow-sm overflow-hidden">
                <div style={{ height: "220px", overflow: "hidden" }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-100 h-100"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div className="p-4">
                  <h3 className="fs-5 mb-2">
                    {project.title}
                  </h3>
                  <p className="mb-0 text-muted">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  
  );
};

export default ProjectPage;
