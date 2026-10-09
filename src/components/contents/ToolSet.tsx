const ToolSet = () => {
interface ToolCategory {
  title: string;
  description: string;
  icon: string;
  tools: string[];
}

const toolData: ToolCategory[] = [
  {
    title: "Programming",
    description: "Core languages for building reliable applications.",
    icon: "⌘",
    tools: ["JavaScript", "TypeScript", "Python", "PHP"],
  },
  {
    title: "Frontend",
    description: "Interactive interfaces and polished user experiences.",
    icon: "◧",
    tools: ["React", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    description: "Scalable services, auth flows, and APIs.",
    icon: "⚙",
    tools: ["Laravel", "Node.js", "REST APIs", "JWT Auth"],
  },
  {
    title: "Database",
    description: "Structured data storage and query design.",
    icon: "▣",
    tools: ["PostgreSQL", "MySQL"],
  },
  {
    title: "AI & Data",
    description: "Machine learning, analysis, and automation pipelines.",
    icon: "✦",
    tools: ["OpenCV", "NumPy", "Pandas", "Scikit-learn"],
  },
  {
    title: "DevOps & Tools",
    description: "Collaboration, deployment, and delivery workflows.",
    icon: "☁",
    tools: ["Git", "GitHub", "Docker", "Vercel", "Postman"],
  },
];
    
  return (
    <section className="tools-section" id="tools">
      <div className="tools-container">
        <div className="tools-hero">
          <span className="tools-eyebrow">Stack Overview</span>
          <h2 className="tools-title">Tools & Technologies</h2>
          <p className="tools-subtitle">
            A curated set of modern tools I use to turn ideas into dependable digital products.
          </p>
          <div className="tools-stats">
            <div><strong>6</strong><span>Focus areas</span></div>
            <div><strong>20+</strong><span>Tools used</span></div>
            <div><strong>100%</strong><span>Practical use</span></div>
          </div>
        </div>

        <div className="tools-grid">
          {toolData.map((category, index) => (
            <div className="tool-card" key={index}>
              <div className="tool-icon">{category.icon}</div>
              <div className="tool-card-body">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <div className="tool-tags">
                {category.tools.map((tool, idx) => (
                  <span className="tool-tag" key={idx}>{tool}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolSet;
