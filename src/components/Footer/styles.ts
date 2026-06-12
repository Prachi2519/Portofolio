import styled from "styled-components";

export const Container = styled.footer`
  border-top: 1px solid var(--border);
  background: var(--header-bg);
  padding: 3rem clamp(2rem, 6vw, 10rem);
  margin-top: 12rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;

  .logo{
    display: inline-flex;
    gap: 0.4rem;
    color: var(--text);
    font-size: 2.2rem;
    font-weight: 900;
  }

  p{
    color: var(--soft);
    font-weight: 700;
    line-height: 1.5;
    max-width: 48rem;
  }

  .social-media{
    display: flex;
    align-items: center;
    gap: 0.8rem;

    a{
      display: grid;
      place-items: center;
      width: 3.8rem;
      height: 3.8rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--card-bg);
      transition: background 0.2s ease, transform 0.2s ease;

      &:hover{
        background: var(--card-bg-strong);
        transform: translateY(-2px);
      }
    }

    img{
      width: 2rem;
      filter: var(--icon-filter);
    }
  }

  @media(max-width: 760px){
    flex-direction: column;
    text-align: center;
  }
`
