import { Container } from "./styles";
import githubIcon from "../../assets/github.svg"
import ScrollAnimation from "react-animate-on-scroll";
import { profile, siteCopy } from "../../data/profile";

export function Project() {
  return (
    <Container id="project">
      <div className="section-heading">
        <p className="eyebrow">{siteCopy.projects.eyebrow}</p>
        <h2>{siteCopy.projects.heading}</h2>
        <p>{siteCopy.projects.subtitle}</p>
      </div>
      <div className="projects">
        {profile.projects.map((project, index) => (
          <ScrollAnimation animateIn="fadeInUp" delay={(index + 1) * 100} key={project.title}>
            <article className="project">
              <header>
                <div>
                  <span>{project.eyebrow}</span>
                  <h3>{project.title}</h3>
                </div>
                <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub repository`}>
                  <img src={githubIcon} alt="" />
                </a>
              </header>
              <ul className="project-points">
                {project.bullets.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <footer>
                <ul className="tech-list">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </footer>
            </article>
          </ScrollAnimation>
        ))}
      </div>
    </Container>
  );
}
