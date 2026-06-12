import { Container } from "./styles";
import ScrollAnimation from "react-animate-on-scroll";
import { profile, siteCopy } from "../../data/profile";

export function About() {
  return (
    <Container id="about">
      <div className="section-heading">
        <ScrollAnimation animateIn="fadeInUp">
          <p className="eyebrow">{siteCopy.about.eyebrow}</p>
          <h2>{siteCopy.about.heading}</h2>
        </ScrollAnimation>
      </div>

      <div className="about-grid">
        <ScrollAnimation animateIn="fadeInUp" delay={100}>
          <div className="summary-block">
            <p>{profile.summary}</p>
            <p>{profile.about}</p>
            <div className="focus-strip" aria-label="Core focus areas">
              {profile.focusAreas.map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="fadeInUp" delay={200}>
          <div className="timeline">
            <article>
              <span>Education</span>
              <h3>{profile.education.degree}</h3>
              <p>{profile.education.school}</p>
              <p>{profile.education.focus}</p>
              <small>{profile.education.duration} / {profile.education.metric}</small>
            </article>
          </div>
        </ScrollAnimation>
      </div>

      <div className="skill-grid">
        {profile.skillGroups.map((group, index) => (
          <ScrollAnimation animateIn="fadeInUp" delay={(index + 1) * 90} key={group.title}>
            <article>
              <h3>{group.title}</h3>
              <p className="skill-note">{group.description}</p>
              <div>
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          </ScrollAnimation>
        ))}
      </div>
    </Container>
  )
}
