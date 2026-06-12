import styled from "styled-components";


export const Container = styled.main`
  position: relative;
  z-index: 0;
  padding: 0 clamp(2rem, 6vw, 10rem);
  overflow-x: hidden;
  #tsparticles{
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    opacity: 0.74;
  }

  html.light & #tsparticles{
    opacity: 0.38;
  }
`
