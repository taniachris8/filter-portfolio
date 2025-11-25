export function ProjectList({ projects }) {
  return (
    <>
      <div className="portfolio-items">
        {projects.map((project, index) => (
          <img
            key={index}
            className="portfolio-img"
            src={project.img}
            alt="Project"
          />
        ))}
      </div>
    </>
  );
}
