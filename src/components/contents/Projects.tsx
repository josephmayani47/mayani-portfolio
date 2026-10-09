import { useRef } from 'react';
import { Link } from 'react-router-dom';

type ProjectItem = {
  title: string;
  summary: string;
  link?: string;
};

type Project = {
  title: string;
  description: string;
  image?: string;
  slug: string;
  items: ProjectItem[];
};

export const projects: Project[] = [
        {
            title: "Blender Projects",
            slug: "blender-projects",
            description: "3D modeling and animation projects created using Blender.",
            image: "blender.png",
            items: [
                { title: "Character Modeling", summary: "High-quality character assets with realistic textures.", link: "https://example.com/blender-characters" },
                { title: "Motion Graphics", summary: "Animated scenes blending motion and visual effects.", link: "https://example.com/blender-motion" }
            ]
        },
        {
            title: "Photoshop Projects",
            slug: "photoshop-projects",
            description: "Editing and graphic design projects created using Adobe Photoshop.",
            image: "photoshop.png",
            items: [
                { title: "Photo Retouching", summary: "Professional image edits for portraits and product shots.", link: "https://example.com/photoshop-retouch" },
                { title: "Brand Graphics", summary: "Logo and poster designs with polished visual identity.", link: "https://example.com/photoshop-brand" }
            ]
        },
        {
            title: "Web Development Projects",
            slug: "web-development-projects",
            description: "Web applications developed using HTML, CSS, and JavaScript.",
            image: "web.png",
            items: [
                { title: "Responsive Portfolio", summary: "A modern website built with React and responsive design.", link: "https://example.com/web-portfolio" },
                { title: "E-commerce UI", summary: "Interactive store front-end with product filtering and animations.", link: "https://example.com/web-ecommerce" }
            ]
        },
        {
            title: "Data Science Projects",
            slug: "data-science-projects",
            description: "Data analysis and machine learning projects using Python and R.",
            image: "ds.png",
            items: [
                { title: "Sales Forecasting", summary: "Time series predictions for revenue and demand planning.", link: "https://example.com/data-sales" },
                { title: "Customer Insights", summary: "Behavioral analytics and segmentation models.", link: "https://example.com/data-customer" }
            ]
        },
        {
            title: "AI Projects",
            slug: "ai-projects",
            description: "Artificial Intelligence projects involving machine learning and deep learning.",
            image: "AI.png",
            items: [
                { title: "Image Recognition", summary: "Computer vision models for object detection.", link: "https://example.com/ai-vision" },
                { title: "Chatbot Assistant", summary: "NLP models for intelligent user interaction.", link: "https://example.com/ai-chatbot" }
            ]
        },
        {
            title: "Mobile Development Projects",
            slug: "mobile-development-projects",
            description: "Mobile applications developed for Android and iOS platforms.",
            image: "board.jpeg",
            items: [
                { title: "Cross-platform App", summary: "A mobile experience built with React Native.", link: "https://example.com/mobile-app" },
                { title: "On-demand Service", summary: "An app for booking services and managing requests.", link: "https://example.com/mobile-service" }
            ]
        }
    ];

export const featuredProjects = [
  {
    label: 'Most Popular',
    project: projects.find((project) => project.slug === 'ai-projects') ?? projects[0],
  },
  {
    label: 'Most Recent',
    project: projects[projects.length - 1] ?? projects[0],
  },
];

const Projects = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right"): void => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const card = container.querySelector<HTMLElement>('.project-item');
    const scrollAmount = card ? card.getBoundingClientRect().width + 20 : container.clientWidth;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="projects" id="projects">
      <div className="st"><p>PROJECTS</p></div>

      <div className="controls">
        <button onClick={() => scroll("left")} aria-label="Scroll projects left">
          ←
        </button>
        <button onClick={() => scroll("right")} aria-label="Scroll projects right">
          →
        </button>
      </div>

      <div className="project-list" ref={scrollRef}>
        {projects.map((project) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            className="project-item project-link"
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <img src={project.image} alt={project.title} />
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Projects;
