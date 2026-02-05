import { Link, NavLink } from "react-router";

const Header = () => {
  return (
    <>
      <header
        className="fbs__net-navbar navbar navbar-expand-lg dark"
        aria-label="freebootstrap.net navbar"
      >
        <div className="container d-flex align-items-center justify-content-between">
          <Link className="navbar-brand w-auto" to='/'>
            <img
              style={{ height: "50px" }}
              className="logo dark img-fluid"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR77Aln3EZbr1SRtMzjuKOIgBtJnTwtIEKRog&s"
              alt="FreeBootstrap.net image placeholder"
            />
          </Link>

          <div
            className="offcanvas offcanvas-start w-75"
            id="fbs__net-navbars"
            tabIndex={-1}
            aria-labelledby="fbs__net-navbarsLabel"
          >
            <div className="offcanvas-header">
              <div className="offcanvas-header-logo">
                <Link
                  className="logo-link"
                  id="fbs__net-navbarsLabel"
                  to='/'
                >
                  <img
                    className="logo dark img-fluid" style={{height:'100px'}}
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR77Aln3EZbr1SRtMzjuKOIgBtJnTwtIEKRog&s"
                    alt="FreeBootstrap.net image placeholder"
                  />

                 
                </Link>
              </div>
              <button
                className="btn-close btn-close-black"
                type="button"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>

            <div className="offcanvas-body align-items-lg-center">
              <ul className="navbar-nav nav me-auto ps-lg-5 mb-2 mb-lg-0">
                <li className="nav-item">
                  <NavLink to="/"
                    className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`}
                    
                    aria-current="page"
                  >
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/about"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    About
                  </NavLink>
                </li>
                 <li className="nav-item">
                  <NavLink to="/team"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    Team
                  </NavLink>
                </li>
              
                <li className="nav-item">
                  <NavLink to="/service"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    Service
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/project"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    Projects
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/gallery"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    Gallery
                  </NavLink>
                </li>
                 <li className="nav-item">
                  <NavLink to="/testimonial"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    Testimonial
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/profile"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    Profile
                  </NavLink>
                </li>
                 <li className="nav-item">
                  <NavLink to="/expertise"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    Expertise
                  </NavLink>
                </li>

                 <li className="nav-item">
                  <NavLink to="/faq"  className={`nav-link scroll-link ${(isActive:any)=>{isActive ? "active": ""}}`} >
                    FAQ
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>

          <div className="ms-auto w-auto">
            <div className="header-social d-flex align-items-center gap-1">
              <Link className="btn btn-primary py-2" to='/contact'>
                Contact Us
              </Link>

              <button
                className="fbs__net-navbar-toggler justify-content-center align-items-center ms-auto"
                data-bs-toggle="offcanvas"
                data-bs-target="#fbs__net-navbars"
                aria-controls="fbs__net-navbars"
                aria-label="Toggle navigation"
                aria-expanded="false"
              >
                <svg
                  className="fbs__net-icon-menu"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="21" x2="3" y1="6" y2="6"></line>
                  <line x1="15" x2="3" y1="12" y2="12"></line>
                  <line x1="17" x2="3" y1="18" y2="18"></line>
                </svg>
                <svg
                  className="fbs__net-icon-close"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18"></path>
                  <path d="m6 6 12 12"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
