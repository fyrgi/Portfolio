import profileImage from "../../assets/img/RositsaNikolova.jpg";
import cvPdf from "../../assets/files/CV-Rositsa_Nikolova.pdf";
import { useLanguage } from "../../context/LanguageContext.jsx";
import "./Cv.scss";

function CvItem({ date, datetime, title, description }) {
  return (
    <li>
      <time dateTime={datetime}>{date}</time>
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  );
}

export default function Cv() {
  const { content, language } = useLanguage();
  const cv = content.cv;

  return (
    <div className="page">
      <aside className="sidebar" aria-label={cv.profileLabel}>
        <img className="profile-img" src={profileImage} alt={cv.imageAlt} />
        <h1>{cv.name}</h1>
        <p className="role">{cv.role}</p>

        <div className="contact">
          <h2>{cv.contactTitle}</h2>
          <p>
            <strong>{cv.phoneLabel}</strong>
            <br />
            <a href="tel:+46000000000">+46 000 000 000</a>
          </p>
          <p>
            <strong>{cv.linkedinLabel}</strong>
            <br />
            <a
              href="https://linkedin.com/in/nikolova-rositsa"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/nikolova-rositsa
            </a>
          </p>
          <p>
            <strong>{cv.addressLabel}</strong>
            <br />
            {cv.address}
          </p>
          <a
            className="download"
            href={cvPdf}
            download
          >
            {cv.download}
          </a>
        </div>
      </aside>

      <main className="main" lang={language}>
        <p className="section-label">{cv.eyebrow}</p>
        <p className="intro">{cv.intro}</p>

        <section aria-labelledby="who-heading">
          <h2 id="who-heading">{cv.whoTitle}</h2>
          <p>{cv.whoText}</p>
        </section>

        <section aria-labelledby="spark-heading">
          <h2 id="spark-heading">
            {cv.sparkTitle} <span className="section-label">· {cv.sparkLabel}</span>
          </h2>
          <p>{cv.sparkText}</p>
        </section>

        <section aria-labelledby="done-heading">
          <h2 id="done-heading">{cv.doneTitle}</h2>
          <p>{cv.doneIntro}</p>
          <ol className="timeline">
            {cv.milestones.map((milestone) => (
              <CvItem key={milestone.datetime} {...milestone} />
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
