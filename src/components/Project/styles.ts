import styled from "styled-components";

export const Container = styled.section`
  padding-top: 12rem;
  
  .section-heading{
    max-width: 82rem;
    margin: 0 auto 3.6rem;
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
      font-size: clamp(3rem, 4.8vw, 5.4rem);
      line-height: 1.08;
    }

    h2 + p{
      color: var(--muted);
      font-size: 1.75rem;
      line-height: 1.65;
      margin: 1.4rem auto 0;
      max-width: 72rem;
    }
  }

  .projects{
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.6rem;

    & > div{
      height: 100%;
    }
  }

  .project{
    min-height: 100%;
    padding: 2.4rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    background:
      linear-gradient(145deg, rgba(255, 255, 255, 0.085), rgba(255, 255, 255, 0.032)),
      var(--card-bg);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);
    transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
    display: flex;
    flex-direction: column;
    color: var(--text);
    position: relative;
    overflow: hidden;

    &:before{
      content: "";
      position: absolute;
      inset: 0 0 auto;
      height: 0.3rem;
      background: linear-gradient(90deg, var(--accent), var(--cyan), transparent);
    }

    &:hover{
      transform: translateY(-6px);
      border-color: var(--border-strong);
      background: var(--card-bg-strong);
      box-shadow: 0 2.5rem 7rem var(--shadow), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }

    header{
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 2rem;
      margin-bottom: 2.4rem;

      span{
        color: var(--cyan);
        display: block;
        font-size: 1.2rem;
        font-weight: 900;
        line-height: 1.4;
        margin-bottom: 0.8rem;
        text-transform: uppercase;
      }

      h3{
        color: var(--text);
        font-size: 2.7rem;
        line-height: 1.08;
        text-wrap: balance;
      }

      a{
        flex: 0 0 auto;
        display: grid;
        place-items: center;
        width: 4.2rem;
        height: 4.2rem;
        border: 1px solid var(--border);
        border-radius: 8px;
        background:
          linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.045)),
          var(--card-bg-strong);
        transition: background 0.2s ease, transform 0.2s ease, border-color 0.2s ease;

        &:hover{
          background: var(--surface-2);
          transform: translateY(-2px);
          border-color: var(--border-strong);
        }
      }

      img {
        width: 2.1rem;
        filter: var(--icon-filter);
      }
    }
      
    .project-points{
      display: grid;
      gap: 1.3rem;
      margin-bottom: 2.4rem;

      li{
        color: var(--muted);
        font-size: 1.5rem;
        line-height: 1.65;
        padding-left: 1.8rem;
        position: relative;

        &:before{
          content: "";
          position: absolute;
          top: 1rem;
          left: 0;
          width: 0.6rem;
          height: 0.6rem;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 1.2rem rgba(214, 111, 157, 0.5);
        }
      }
    }

    footer{
      margin-top: auto;
    }

    .tech-list{
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.8rem;

      li{
        border: 1px solid var(--border);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.035);
        color: var(--soft);
        font-size: 1.2rem;
        font-weight: 800;
        padding: 0.7rem 1rem;
      }
    }
  }

  @media (max-width: 1120px){
    .projects{
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 620px){
    padding-top: 9rem;

    .project{
      padding: 2rem;

      header{
        h3{
          font-size: 2.35rem;
        }
      }
    }
  }
`
