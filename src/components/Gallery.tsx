const galleryImages = [
  "/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg", "/6.jpg",
  "/7.jpg", "/8.jpg", "/9.jpg", "/10.jpg", "/11.jpg", "/12.jpg",
  "/13.jpg", "/14.jpg", "/15.jpg", "/16.jpg", "/17.jpg", "/18.jpg",
  "/19.jpg", "/20.jpg", "/30.jpg", "/22.jpg", "/23.jpg", "/24.jpg",
  "/25.jpg", "/26.jpg", "/27.jpg", "/7.jpg", "/29.jpg", "/30.jpg",
];

const Gallery = () => {
  return (
    <section className="section pricing__v2" id="expertise">
      <div className="container">

        {/* Section Header */}
        <div className="row mb-5">
          <div className="col-md-6 mx-auto text-center">
            <span
              className="subtitle text-uppercase mb-3"
              data-aos="fade-up"
            >
              Gallery
            </span>
            <h2
              className="mb-3"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Our Work in Action
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
            >
              A glimpse into our engineering, management, and training
              activities across Nepal.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="row">
          {galleryImages.map((src, index) => (
            <div
              key={index}
              className="col-lg-4 col-md-6 mb-4"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <img
                src={src}
                className="w-100 shadow-1-strong rounded"
                alt={`Gallery image ${index + 1}`}
                style={{
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;
