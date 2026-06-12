import { Container } from './styles'
import linkedin from '../../assets/linkedin.svg'
import githubIcon from '../../assets/github.svg'
import { profile, siteCopy } from '../../data/profile'

export function Footer() {
  return (
    <Container className="footer">
      <a href="#home" className="logo">
        <span>Prachi</span>
        <span>Gupta</span>
      </a>
      <div>
        <p>{siteCopy.footer.tagline}</p>
      </div>
      <div className="social-media">
        {profile.socials
          .filter((social) => social.kind === 'github' || social.kind === 'linkedin')
          .map((social) => (
            <a href={social.href} target="_blank" rel="noreferrer" key={social.label} aria-label={social.label}>
              {social.kind === 'github' && <img src={githubIcon} alt="" />}
              {social.kind === 'linkedin' && <img src={linkedin} alt="" />}
            </a>
          ))}
      </div>
    </Container>
  )
}
