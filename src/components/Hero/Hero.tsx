import { Container } from "./styles"
import ScrollAnimation from "react-animate-on-scroll"
import { NavHashLink } from "react-router-hash-link"
import linkedin from '../../assets/linkedin.svg'
import githubIcon from '../../assets/github.svg'
import profilePhoto from '../../assets/prachi-gupta-profile.webp'
import { profile, siteCopy } from "../../data/profile"

export function Hero() {
  const primarySocials = profile.socials.filter(
    (social) => social.kind === 'github' || social.kind === 'linkedin'
  )

  return (
    <Container id="home">
      <div className="hero-text">
        <ScrollAnimation animateIn="fadeInUp">
          <p className="eyebrow">{siteCopy.hero.statusLine}</p>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp" delay={0.2 * 1000}>
          <h1>{profile.name}</h1>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp" delay={0.4 * 1000}>
          <h3>{profile.role}</h3>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp" delay={0.6 * 1000}>
          <p className="hero-summary">{profile.headline}</p>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp" delay={0.7 * 1000}>
          <div className="hero-actions">
            <NavHashLink smooth to="#project" className="button">{siteCopy.hero.primaryCta}</NavHashLink>
            <a href={profile.resume} download className="button secondary">{siteCopy.hero.secondaryCta}</a>
          </div>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeInUp" delay={0.8 * 1000}>
          <div className="social-media">
            {primarySocials.map((social) => (
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                key={social.label}
                aria-label={social.label}
                className="social-handle"
              >
                <span className="handle-icon">
                  {social.kind === 'github' && <img src={githubIcon} alt="" />}
                  {social.kind === 'linkedin' && <img src={linkedin} alt="" />}
                </span>
                <span>{social.label}</span>
              </a>
            ))}
            {profile.codingProfiles.map((codingProfile) => (
              <a
                href={codingProfile.href}
                target="_blank"
                rel="noreferrer"
                key={codingProfile.label}
                aria-label={`${codingProfile.label} coding profile`}
                className="social-handle"
                title={codingProfile.label}
              >
                <span className="handle-icon">
                  <img src={codingProfile.icon} alt="" />
                </span>
                <span>{codingProfile.handleLabel ?? codingProfile.label}</span>
              </a>
            ))}
          </div>
        </ScrollAnimation>
      </div>
      <ScrollAnimation animateIn="fadeInUp" delay={0.5 * 1000}>
        <figure className="hero-portrait" aria-label="Prachi Gupta portrait">
          <img src={profilePhoto} alt="Prachi Gupta" />
        </figure>
      </ScrollAnimation>
    </Container>
  )
}
