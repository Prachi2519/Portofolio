import styled from "styled-components";

export const Container = styled.section`
  padding-top: 12rem;

  header{
    max-width: 76rem;
    margin: 0 auto;
    text-align: center;

    .eyebrow{
      color: var(--accent);
      font-size: 1.3rem;
      font-weight: 900;
      margin-bottom: 1rem;
      text-transform: uppercase;
    }

    h2{
      color: var(--text);
      font-size: clamp(3.4rem, 5vw, 6.2rem);
      line-height: 1.02;
    }

    p{
      color: var(--muted);
      font-size: 1.85rem;
      line-height: 1.7;
      margin-top: 1.4rem;
    }
  }

  .contacts{
    display: grid;
    grid-template-columns: minmax(0, 42rem);
    justify-content: center;
    gap: 1.2rem;
    margin-top: 3rem;

    div{
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1.3rem;
      min-height: 7rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--card-bg);
      padding: 1.4rem 1.8rem;
      transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;

      img{
        width: 2.8rem;
        filter: var(--icon-filter);
      }

      a{
        color: var(--text);
        font-weight: 800;
        overflow-wrap: anywhere;
      }

      &:hover{
        border-color: var(--border-strong);
        background: var(--card-bg-strong);
        transform: translateY(-2px);
      }
    }
  }

  @media(max-width: 760px){
    padding-top: 9rem;

    .contacts{
      grid-template-columns: 1fr;
    }
  }
`
