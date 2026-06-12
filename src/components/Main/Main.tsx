import Particles from "react-tsparticles"
import { Container } from "./styles";
import { Hero } from "../Hero/Hero";
import { About } from "../About/About";
import { Contact } from "../Contact/Contact";
import { Project } from "../Project/Project";

export function Main() {
  return (
    <Container>
      <Particles
        id="tsparticles"
        options={{
          fullScreen: {
            enable: false,
          },
          detectRetina: true,
          fpsLimit: 45,
          interactivity: {
            events: {
              onHover: {
                enable: true,
                mode: "grab",
              },
              resize: true,
            },
            modes: {
              grab: {
                distance: 150,
                lineLinked: {
                  opacity: 0.22,
                },
              },
            },
          },
          particles: {
            color: {
              value: ["#D66F9D", "#E6A56F", "#9F4D77"],
            },
            lineLinked: {
              color: "#D66F9D",
              distance: 140,
              enable: true,
              opacity: 0.06,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outMode: "out",
              random: false,
              speed: 0.55,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 900,
              },
              limit: 42,
              value: 22,
            },
            opacity: {
              random: true,
              value: 0.28,
            },
            shape: {
              type: "circle",
            },
            size: {
              random: true,
              value: 2,
            },
          },
        }}
      />
      <Hero></Hero>
      <About></About>
      <Project></Project>
      <Contact></Contact>
    </Container>
  );
}
