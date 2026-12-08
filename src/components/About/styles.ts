import styled from "styled-components";

export const Container = styled.section`
  padding-top: 6.4rem;

  .section-heading{
    max-width: 84rem;
    margin-bottom: 2.4rem;

    .eyebrow{
      color: var(--accent);
      font-size: 1.3rem;
      font-weight: 900;
      margin-bottom: 1rem;
      text-transform: uppercase;
    }

    h2{
      color: var(--text);
      font-size: clamp(3rem, 4.6vw, 5.2rem);
      line-height: 1.08;
    }
  }

  .about-grid{
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(32rem, 0.8fr);
    gap: 2rem;
    align-items: stretch;
  }

  .summary-block,
  .timeline article,
  .skill-grid article{
    border: 1px solid var(--border);
    border-radius: 8px;
    background:
      linear-gradient(145deg, rgba(255, 255, 255, 0.085), rgba(255, 255, 255, 0.035)),
      var(--card-bg);
    box-shadow: 0 2rem 6rem var(--shadow), inset 0 1px 0 rgba(255, 255, 255, 0.07);
  }

  .summary-block{
    height: 100%;
    padding: clamp(2.4rem, 4vw, 4rem);
    position: relative;
    overflow: hidden;

    &:before{
      content: "";
      position: absolute;
      inset: 0 0 auto;
      height: 0.3rem;
      background: linear-gradient(90deg, var(--accent), var(--cyan), transparent);
    }

    p{
      max-width: 84rem;
      color: var(--muted);
      font-size: clamp(1.65rem, 1.8vw, 2rem);
      line-height: 1.75;

      & + p{
        margin-top: 1.8rem;
      }
    }

    .focus-strip{
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.9rem;
      margin-top: 2.4rem;

      span{
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 4.4rem;
        border: 1px solid var(--border-strong);
        border-radius: 8px;
        background:
          linear-gradient(145deg, rgba(214, 111, 157, 0.13), rgba(230, 165, 111, 0.06)),
          var(--surface);
        color: var(--text);
        font-size: 1.25rem;
        font-weight: 850;
        letter-spacing: 0;
        padding: 0.8rem 1.15rem;
        text-align: center;
      }
    }
  }

  .timeline{
    display: grid;
    gap: 1.2rem;
    height: 100%;

    article{
      height: 100%;
      padding: 2.4rem;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;

      &:before{
        content: "";
        position: absolute;
        inset: 0 auto 0 0;
        width: 0.3rem;
        background: linear-gradient(180deg, var(--accent), var(--cyan));
      }

      span{
        color: var(--cyan);
        font-size: 1.2rem;
        font-weight: 900;
        text-transform: uppercase;
      }

      h3{
        color: var(--text);
        font-size: 2rem;
        margin: 1rem 0 0.7rem;
      }

      p,
      small{
        color: var(--muted);
        line-height: 1.5;
      }

      p + p{
        margin-top: 0.8rem;
      }

      small{
        display: inline-flex;
        align-items: center;
        gap: 0.7rem;
        width: fit-content;
        margin-top: 1.8rem;
        padding-top: 1.8rem;
        font-weight: 850;
      }

      .schooling-list{
        display: grid;
        gap: 0.9rem;
        margin-top: 2rem;
        padding-top: 1.6rem;
        border-top: 1px solid var(--border);
      }

      .education-subhead{
        color: var(--cyan);
        font-size: 1.2rem;
        font-weight: 900;
        text-transform: uppercase;
      }

      .schooling-row{
        display: grid;
        grid-template-columns: 7rem minmax(0, 1fr) auto;
        align-items: center;
        gap: 0.8rem;

        & > span{
          color: var(--text);
          font-size: 1.25rem;
          font-weight: 850;
        }

        p{
          color: var(--muted);
          font-size: 1.3rem;
        }

        strong{
          display: inline-block;
          min-width: 6.2rem;
          color: var(--text);
          font-size: 1.3rem;
          font-weight: 850;
          text-align: right;
          white-space: nowrap;
        }
      }

      .timeline-points{
        display: grid;
        gap: 0.8rem;
        margin-top: 1.6rem;

        li{
          color: var(--muted);
          font-size: 1.42rem;
          line-height: 1.55;
          padding-left: 1.6rem;
          position: relative;

          &:before{
            content: "";
            position: absolute;
            left: 0;
            top: 0.85rem;
            width: 0.5rem;
            height: 0.5rem;
            border-radius: 50%;
            background: var(--accent);
          }
        }
      }
    }
  }

  .skill-grid{
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1.4rem;
    margin-top: 1.4rem;

    & > div{
      height: 100%;
    }

    article{
      min-height: 21rem;
      padding: 2rem;
      height: 100%;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;

      &:before{
        content: "";
        position: absolute;
        inset: 0 0 auto;
        height: 0.25rem;
        background: linear-gradient(90deg, var(--accent), var(--cyan));
      }

      h3{
        color: var(--text);
        font-size: 1.8rem;
        margin-bottom: 1rem;
      }

      .skill-note{
        color: var(--muted);
        font-size: 1.35rem;
        line-height: 1.5;
        margin-bottom: 1.6rem;
        min-height: 6.1rem;
      }

      div{
        display: flex;
        flex-wrap: wrap;
        gap: 0.8rem;
        margin-top: auto;
      }

      span{
        border: 1px solid var(--border);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.035);
        color: var(--muted);
        font-size: 1.25rem;
        font-weight: 800;
        padding: 0.7rem 1rem;
      }
    }
  }

  .about-details{
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.4rem;
    margin-top: 1.4rem;

    article{
      min-height: 100%;
      padding: 2.4rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.085), rgba(255, 255, 255, 0.035)),
        var(--card-bg);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);
      position: relative;
      overflow: hidden;

      &:before{
        content: "";
        position: absolute;
        inset: 0 0 auto;
        height: 0.25rem;
        background: linear-gradient(90deg, var(--accent), var(--cyan));
      }
    }

    .detail-label{
      display: block;
      color: var(--cyan);
      font-size: 1.2rem;
      font-weight: 900;
      text-transform: uppercase;
      margin-bottom: 1rem;
    }

    h3{
      color: var(--text);
      font-size: 2rem;
      line-height: 1.2;
    }

    .detail-meta{
      color: var(--muted);
      font-size: 1.35rem;
      line-height: 1.5;
      margin-top: 0.7rem;
    }

    ul{
      display: grid;
      gap: 1rem;
      margin-top: 1.6rem;
    }

    li{
      color: var(--muted);
      font-size: 1.42rem;
      line-height: 1.55;
      padding-left: 1.6rem;
      position: relative;

      &:before{
        content: "";
        position: absolute;
        left: 0;
        top: 0.8rem;
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        background: var(--accent);
      }
    }
  }

  @media (max-width: 1060px){
    .about-grid{
      grid-template-columns: 1fr;
    }

    .skill-grid{
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .about-details{
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 620px){
    padding-top: 5rem;

    .skill-grid{
      grid-template-columns: 1fr;
    }

    .summary-block,
    .timeline article,
    .skill-grid article,
    .about-details article{
      padding: 2rem;
    }

    .summary-block{
      .focus-strip{
        grid-template-columns: 1fr;
      }
    }

    .timeline article{
      .schooling-row{
        grid-template-columns: 6.5rem minmax(0, 1fr);

        strong{
          grid-column: 2;
        }
      }
    }

  }
`
