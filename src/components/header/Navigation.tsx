import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { featuredProjects } from "../contents/Projects";

const Navigation = () => {

  return (
    <div className="container" id="container">
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="#container" aria-label="Mayani home">
          <svg id="logo" viewBox="0 0 120 40" role="img" aria-labelledby="logo-title logo-description">
            <title id="logo-title">Mayani logo</title>
            <desc id="logo-description">A stylized letter M inside a rounded square</desc>
            <rect x="2" y="2" width="36" height="36" rx="10" fill="#f59e0b" />
            <path d="M11 28V12h4l5 7 5-7h4v16h-4V18l-5 7-5-7v10h-4Z" fill="#111827" />
            <text x="48" y="26" fill="currentColor" fontFamily="Roboto, sans-serif" fontSize="16" fontWeight="700" letterSpacing="1.5">MAYANI</text>
          </svg>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#"><b>HOME</b></a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#profile"><b>PROFILE</b></a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#projects"><b>PROJECTS</b></a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#skills"><b>SKILLS</b></a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#tools"><b>TOOLSET</b></a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contacts"><b>CONTACTS</b></a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    
    <div className="hero-section">
      <div className="banner">
        <div className="hero-glow"></div>
        <div className="hero-wave"></div>

        <div className="mane">
          <div className="cv">
            <a href="https://github.com/josephmayani47" target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="Open GitHub profile">
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <Link to="/resume" className="resume-link">Resume</Link>
          </div>
        </div>
        <div className="name">
          <div className="sub-title">Crafting thoughtful digital experiences with code, design, and purpose.</div>

          <div className="featured-projects">
            {featuredProjects.map(({ label, project }) => (
              <Link
                key={label}
                to={`/projects/${project.slug}`}
                className="featured-project-card"
              >
                <span className="featured-tag">{label}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </Link>
            ))}
          </div>

          <div className="hero-actions">
            <a href="#projects" className="hero-btn primary">View Projects</a>
            <a href="#contacts" className="hero-btn secondary">Let’s Connect</a>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Navigation;
