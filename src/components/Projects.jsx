function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Work</h2>
      <div className="projects-grid">
        <div className="project-card">
          <h3>E-Commerce Website</h3>
          <p>A full-stack store built with React and .NET.</p>
          <a href="https://github.com/code-neha2811/Todo" target="_blank" rel="noreferrer">
            <button className="view-btn">View Code</button>
          </a>
        </div>
        <div className="project-card">
          <h3>Task Manager App</h3>
          <p>A simple app to track your daily goals and tasks.</p>
          <a href="https://github.com/code-neha2811/cv-html" target="_blank" rel="noreferrer">
            <button className="view-btn">View Code</button>
          </a>
        </div>
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>This very website you are looking at right now!</p>
          <a href="https://github.com/code-neha2811/webpage" target="_blank" rel="noreferrer">
            <button className="view-btn">View Code</button>
          </a>
        </div>
      </div>
    </section>
  );
}
export default Projects;