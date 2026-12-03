import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import routes from "../../data/Routes.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import "./Navbar.scss";

function LanguageFlag({ language }) {
  if (language === "sv") {
    return (
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 16">
        <rect width="24" height="16" fill="#006aa7" />
        <path d="M7 0h2v16H7zM0 7h24v2H0z" fill="#fecc00" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 16">
      <rect width="24" height="16" fill="#012169" />
      <path
        d="m0 0 24 16m0-16L0 16"
        stroke="#fff"
        strokeWidth="4"
      />
      <path
        d="m0 0 24 16m0-16L0 16"
        stroke="#c8102e"
        strokeWidth="1.5"
      />
      <path d="M10 0h4v16h-4zM0 6h24v4H0z" fill="#fff" />
      <path d="M11 0h2v16h-2zM0 7h24v2H0z" fill="#c8102e" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const { language, setLanguage, content } = useLanguage();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const nextLanguage = language === "en" ? "sv" : "en";
  const navigation = content.navigation;

  const menuOpen = menuOpenPath === location.pathname;

  return (
    <nav className="navbar" aria-label={navigation.label}>
      <button
        type="button"
        className="navbar__toggle"
        aria-label={menuOpen ? navigation.closeMenu : navigation.openMenu}
        aria-expanded={menuOpen}
        aria-controls="navbar-links"
        onClick={() =>
          setMenuOpenPath(menuOpen ? null : location.pathname)
        }
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          className="navbar__menu-icon"
        >
          <path
            d="M4 7h16M4 12h16M4 17h16"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </svg>
      </button>
      <ul
        className="navbar__list"
        id="navbar-links"
        data-open={menuOpen}
      >
        {routes.map(({ path, titleKey }) => (
          <li key={path}>
            <NavLink
              className="navbar__link"
              to={path}
              onClick={() => setMenuOpenPath(null)}
            >
              {navigation[titleKey]}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="navbar__actions">
        <button
          type="button"
          className="navbar__language-toggle"
          aria-label={
            nextLanguage === "sv"
              ? navigation.switchToSwedish
              : navigation.switchToEnglish
          }
          title={
            nextLanguage === "sv"
              ? navigation.switchToSwedish
              : navigation.switchToEnglish
          }
          onClick={() => setLanguage(nextLanguage)}
        >
          <LanguageFlag language={nextLanguage} />
        </button>
        <button
          type="button"
          className="navbar__theme-toggle"
          data-theme={theme}
          aria-label={
            theme === "dark"
              ? navigation.switchToLight
              : navigation.switchToDark
          }
          aria-pressed={theme === "dark"}
          title={
            theme === "dark"
              ? navigation.switchToLight
              : navigation.switchToDark
          }
          onClick={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            className="navbar__theme-icon navbar__theme-sun"
          >
            <circle
              cx="12"
              cy="12"
              r="4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          </svg>
          <span className="navbar__theme-track" aria-hidden="true">
            <span className="navbar__theme-thumb" />
          </span>
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            className="navbar__theme-icon navbar__theme-moon"
          >
            <path
              d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
