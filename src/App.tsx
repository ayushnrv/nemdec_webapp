import { Bounce, ToastContainer } from "react-toastify";
import About from "./components/About";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Feature from "./components/Feature";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Pricing from "./components/Pricing";
import Service from "./components/Service";
import Stat from "./components/Stat";
import Testimonial from "./components/Testimonial";
import Work from "./components/Work";

const App = () => {
  return (
    <>
        <div className="site-wrap">
         
          <Header />
 <ToastContainer

/>
          <main>
            <Hero />
            <About />
            <Feature />
            <Pricing />
            <Work />
            <Stat />
            <Service />
            <Testimonial />
            <Faq />
            <Contact />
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
