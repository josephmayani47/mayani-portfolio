import { Link, useParams } from 'react-router-dom';
import { projects } from './Projects';

function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="projects" id="projects">
        <div className="st">
          <p>PROJECTS</p>
        </div>
        <div className="project-list">
          <div className="project-item">
            <h3>Project not found</h3>
            <p>Sorry, this project category does not exist.</p>
            <Link to="/" className="hero-btn secondary">
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="projects" id="projects">
      <div className="st">
        <p>{project.title}</p>
      </div>
      <div className="project-details-header">
        <p>{project.description}</p>
        <Link to="/" className="hero-btn secondary">
          Back to Portfolio
        </Link>
      </div>
      <div className="project-list project-details-list">
        {project.items.map((item, index) => (
          <div key={index} className="project-item project-detail-card">
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            {item.link && (
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="hero-btn primary">
                View Project
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectDetails;
