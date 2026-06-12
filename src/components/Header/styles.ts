import styled from "styled-components";


export const Container = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.6rem clamp(2rem, 6vw, 10rem);
  background: var(--header-bg);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(18px);
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;

  nav{
    display: flex;
    align-items: center;
    gap: 0.6rem;
    a{
      color: var(--muted);
      padding: 0.9rem 1.1rem;
      font-family: 'Red Hat Display', sans-serif;
      font-size: 1.35rem;
      font-weight: 700;
      text-transform: uppercase;
      transition: color 0.2s ease, background 0.2s ease, transform 0.2s ease;

      &.button{
        color: var(--ink);
        margin-left: 0.6rem;
        padding: 1rem 1.8rem;
      }

      &:hover{
        color: var(--text);
        background: var(--card-bg);
        transform: translateY(-1px);
      }
    }

  }

  .theme-toggle{
    min-height: 4rem;
    gap: 0.8rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--card-bg);
    color: var(--text);
    box-shadow: none;
    padding: 0.7rem 1rem;
    text-transform: none;

    &:hover{
      background: var(--card-bg-strong);
      box-shadow: none;
    }

    .theme-track{
      width: 3.6rem;
      height: 2rem;
      border-radius: 999px;
      background: var(--surface-2);
      padding: 0.3rem;
      position: relative;
    }

    .theme-dot{
      display: block;
      width: 1.4rem;
      height: 1.4rem;
      border-radius: 50%;
      background: var(--accent);
      transform: translateX(1.6rem);
      transition: transform 0.2s ease, background 0.2s ease;
    }

    span:last-child{
      font-size: 1.25rem;
      font-weight: 800;
    }
  }

  html.light & .theme-toggle .theme-dot{
    transform: translateX(0);
  }

  .menu{
    width: 4.4rem;
    height: 4.4rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--card-bg);
    position: relative;
    cursor: pointer;
    display: none;
    z-index: 1001;

    &:before{
      top: 1.45rem;
    }
    span{
      top: 2.05rem;
    }
    &:after{
      bottom: 1.45rem;
    }


    &.active:before{
      top: 2.05rem;
      transform: rotate(45deg);
    }

    &.active:after{
      bottom: 1.95rem;
      transform: rotate(135deg);
    }

    &.active span{
      opacity: 0;
    }

  }

  .menu span,
  .menu:before, .menu:after {
    content: "";
    display: block;
    position: absolute;
    left: 1.1rem;
    right: 1.1rem;
    height: 0.2rem;
    background: var(--text);
    transition: 0.24s ease;
  }

  @media (max-width: 960px){
    .menu{
      display: block;
      border-color: transparent;
      background: var(--accent);

      span,
      &:before,
      &:after{
        background: var(--ink);
      }
    }

    nav {
      -ms-overflow-style: none;
      scrollbar-width: none;
      opacity: 0;
      visibility: hidden;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      position: fixed;
      gap: 1.2rem;
      width: 100%;
      height: 100vh;
      top: 0;
      left: 0;
      background:
        linear-gradient(135deg, var(--bg), var(--bg-2)),
        var(--bg);
      transition: opacity 0.25s ease, visibility 0.25s ease;

      a{
        font-size: 1.7rem;
      }

      a.button{
        margin-left: 0;
      }

      &.active{
        opacity: 1;
        visibility: visible;
      }
    }
  }
  
`
