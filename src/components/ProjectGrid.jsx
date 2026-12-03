import { useLanguage } from "../context/LanguageContext.jsx";
import ProjectCard from "./ProjectCard.jsx";
import "./ProjectGrid.scss";

export default function ProjectGrid() {
  const { content } = useLanguage();
  const home = content.home;

  return (
    <div className="project-grid">
      {home.focusedProjects.map((project) => (
        <ProjectCard key={project.id} project={project} labels={home} />
      ))}
    </div>
  );
}