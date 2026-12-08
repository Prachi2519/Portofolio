import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg";
import { profile, siteCopy } from "../../data/profile";


export function Contact(){

  return(
    <Container id="contact">
      <header>
        <p className="eyebrow">{siteCopy.contact.eyebrow}</p>
        <h2>{siteCopy.contact.heading}</h2>
        <p>{siteCopy.contact.subtitle}</p>
      </header>
      <div className="contacts">
        <div>
          <a href={`mailto:${profile.email}`}><img src={emailIcon} alt="Email" /></a> 
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}><img src={phoneIcon} alt="Phone" /></a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        </div>
      </div>
    </Container>
  )
}
