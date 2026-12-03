import { NavLink } from "react-router-dom";
import routes from "../../data/Routes.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import "./Footer.scss";

export default function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="site-footer">
      <nav aria-label={content.footer.navigationLabel}>
        <ul className="site-footer__links">
          {routes.map(({ path, titleKey }) => (
            <li key={path}>
              <NavLink to={path}>{content.navigation[titleKey]}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <p className="site-footer__copyright">
        {content.footer.copyright.replace(
          "{year}",
          String(new Date().getFullYear()),
        )}
      </p>
    </footer>
  );
}
