import { ToastContainer } from "react-toastify";

import Footer from "./components/Footer";
import Header from "./components/Header";
import Testimonial from "./components/Testimonial";
import CompanyProfile from "./components/Profile";
import { Route, Routes } from "react-router";
import Container from "./components/Container";
import AboutPage from "./components/pages/AboutPage";
import TeamPage from "./components/pages/TeamPage";
import ServicePage from "./components/pages/ServicePage";
import ProjectPage from "./components/pages/ProjectPage";
import GalleryPage from "./components/pages/GalleryPage";
import ExpertisePage from "./components/pages/ExpertisePage";
import FaqPage from "./components/pages/FaqPage";
import ContactPage from "./components/pages/ContactPage";
import ScrollToTop from "./components/shared/ScrollToTop";

const App = () => {
  return (
    <>
      <div className="site-wrap">
        <Header />
        <ToastContainer />
          <ScrollToTop />
        <main>

<Routes>
  <Route index element={<Container />} />
  <Route path="about" element={<AboutPage />} />
  <Route path="team" element={<TeamPage />} />
  <Route path="service" element={<ServicePage />} />
  <Route path="project" element={<ProjectPage />} />
  <Route path="gallery" element={<GalleryPage />} />
  <Route path="testimonial" element={<Testimonial />} />
  <Route path="profile" element={<CompanyProfile />} />
  <Route path="expertise" element={<ExpertisePage />} />
  <Route path="faq" element={<FaqPage />} />
  <Route path="contact" element={<ContactPage />} />


</Routes>

         
          <Footer />
        </main>
      </div>

      <button id="back-to-top">
        <i className="bi bi-arrow-up-short"></i>
      </button>
    </>
  );
};

export default App;
