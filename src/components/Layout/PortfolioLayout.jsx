import SiteLayout from "./SiteLayout.jsx";

export default function PortfolioLayout({ children }) {
  return (
    <SiteLayout>
      <div className="portfolio-layout">{children}</div>
    </SiteLayout>
  );
}