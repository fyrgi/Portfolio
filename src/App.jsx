import { Navigate, Route, Routes as RouterRoutes } from "react-router-dom";
import routes from "./data/Routes.jsx";
import { LanguageProvider } from "./context/LanguageProvider.jsx";
import { ThemeProvider } from "./context/ThemeProvider.jsx";
import Home from "./pages/Home/Home.jsx";
import Cv from "./pages/CV/Cv.jsx";
import PortfolioLayout from "./components/Layout/PortfolioLayout.jsx";
import CvLayout from "./components/Layout/CvLayout.jsx";

const routeElements = {
  home: (
    <PortfolioLayout>
      <Home />
    </PortfolioLayout>
  ),
  about: (
    <CvLayout>
      <Cv />
    </CvLayout>
  ),
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RouterRoutes>
          {routes.map(({ path, titleKey }) => (
            <Route
              key={path}
              path={path}
              element={routeElements[titleKey]}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </RouterRoutes>
      </LanguageProvider>
    </ThemeProvider>
  );
}
