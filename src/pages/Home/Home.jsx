import { Link } from "react-router-dom";
import routes from "../../data/Routes.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import ProjectGrid from "../../components/ProjectGrid.jsx";
import "./Home.scss";

export default function Home() {
  const { content } = useLanguage();
  const aboutRoute = routes.find((route) => route.titleKey === "about");

  return (
    <main className="portfolio-page">
      <section className="portfolio-page__hero">
        <p className="portfolio-page__eyebrow">{content.home.eyebrow}</p>
        <h1>{content.home.title}</h1>
        <p className="portfolio-page__role">{content.home.role}</p>
        <p className="portfolio-page__intro">{content.home.intro}</p>
        <p className="portfolio-page__intro">{content.home.focusText}</p>
        <Link className="portfolio-page__link" to={aboutRoute.path}>
          {content.home.aboutLink}
        </Link>
        <a
          className="portfolio-page__link portfolio-page__link--secondary"
          href="#focused-projects"
        >
          {content.home.projectsLink}
        </a>
      </section>

      <section
        className="portfolio-page__projects"
        id="focused-projects"
      >
        <h2>{content.home.projectsTitle}</h2>
        <p>{content.home.projectsIntro}</p>
        <ProjectGrid />
      </section>
    </main>
  );
}
