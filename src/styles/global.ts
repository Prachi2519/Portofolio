import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root{
    --bg: #100b10;
    --bg-2: #1a111b;
    --surface: #211625;
    --surface-2: #2b1c2f;
    --text: #fbf7fb;
    --muted: #d4c7d0;
    --soft: #9d8997;
    --ink: #160c12;
    --accent: #d66f9d;
    --accent-2: #9f4d77;
    --cyan: #e6a56f;
    --rose: #b85b80;
    --amber: #f1c77f;
    --border: rgba(255, 255, 255, 0.12);
    --border-strong: rgba(214, 111, 157, 0.38);
    --card-bg: rgba(255, 255, 255, 0.055);
    --card-bg-strong: rgba(255, 255, 255, 0.085);
    --header-bg: rgba(16, 11, 16, 0.78);
    --grid-line: rgba(255, 255, 255, 0.035);
    --shadow: rgba(0, 0, 0, 0.28);
    --icon-filter: brightness(0) invert(1);
    scroll-padding-top: 10rem;
  }

  html.light{
    --bg: #fff8fb;
    --bg-2: #f6ebf0;
    --surface: #ffffff;
    --surface-2: #f1dde7;
    --text: #25151f;
    --muted: #5f4b58;
    --soft: #806a78;
    --ink: #fff8fb;
    --accent: #8f3f67;
    --accent-2: #bd6d8d;
    --cyan: #7b5636;
    --rose: #b54772;
    --amber: #8a651b;
    --border: rgba(37, 21, 31, 0.12);
    --border-strong: rgba(143, 63, 103, 0.28);
    --card-bg: rgba(255, 255, 255, 0.78);
    --card-bg-strong: rgba(255, 255, 255, 0.94);
    --header-bg: rgba(255, 248, 251, 0.82);
    --grid-line: rgba(143, 63, 103, 0.08);
    --shadow: rgba(143, 63, 103, 0.12);
    --icon-filter: none;
  }

  ul, li {
    text-decoration: none;
    list-style: none;
    margin: 0;
    padding:0;
  }

  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html{
    font-size: 62.5%;
    scroll-behavior: smooth;
  }

  body{
    min-height: 100vh;
    font-size: 1.6rem;
    -webkit-font-smoothing: antialiased;
    background:
      linear-gradient(var(--grid-line) 1px, transparent 1px),
      linear-gradient(90deg, var(--grid-line) 1px, transparent 1px),
      linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 48%, var(--bg) 100%);
    background-size: 48px 48px, 48px 48px, auto;
    color: var(--text);
    transition: background 0.25s ease, color 0.25s ease;
  }

  body, input, textarea, button{
    font-family: 'Red Hat Display', sans-serif;
    font-weight: 400;
    letter-spacing: 0;
  }

  a{
    color: inherit;
    text-decoration: none;
  }

  a:focus-visible,
  button:focus-visible,
  .button:focus-visible{
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }

  section{
    scroll-margin-top: 9rem;
  }

  button, .button{
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background:
      linear-gradient(135deg, var(--accent), var(--cyan));
    color: var(--ink);
    border-radius: 999px;
    box-shadow: 0 1.2rem 3rem var(--shadow), inset 0 1px 0 rgba(255, 255, 255, 0.3);
    font-weight: 900;
    letter-spacing: 0;
    line-height: 1;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

    &:hover{
      transform: translateY(-2px);
      box-shadow: 0 1.6rem 3.8rem var(--shadow);
    }
  }

  .button{
    min-height: 4.8rem;
    padding: 0 2.2rem;
    text-transform: uppercase;
  }

  .button.secondary{
    border: 1px solid var(--border);
    background:
      linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03)),
      var(--card-bg);
    color: var(--text);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);

    &:hover{
      background: var(--card-bg-strong);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }
  }

  button:disabled, .button:disabled{
    cursor: not-allowed;
    opacity: 0.58;
    transform: none;
  }

  .logo{
    color: var(--text);
    font-size: 2.6rem;
    font-weight: 900;
    letter-spacing: 0;
  }

  ::selection{
    background: var(--accent);
    color: var(--ink);
  }

  ::-webkit-scrollbar{
    width: 1rem;
  }

  ::-webkit-scrollbar-track{
    background: var(--bg);
  }

  ::-webkit-scrollbar-thumb{
    background: var(--surface-2);
    border-radius: 999px;
  }

  @media (prefers-reduced-motion: reduce){
    *,
    *:before,
    *:after{
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`
