import styled from "styled-components";

export const Container = styled.section`
  padding-top: clamp(12rem, 15vh, 15rem);
  padding-bottom: 4rem;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(36rem, 52rem);
  align-items: center;
  gap: clamp(2.4rem, 5vw, 6.4rem);

  .hero-text{
    max-width: 82rem;
    position: relative;

    &:before{
      content: "";
      position: absolute;
      left: -2.2rem;
      top: 0.2rem;
      width: 0.3rem;
      height: 12.5rem;
      border-radius: 999px;
      background: linear-gradient(180deg, var(--accent), var(--cyan));
      box-shadow: 0 0 2.4rem rgba(214, 111, 157, 0.32);
    }

    .eyebrow{
      display: inline-flex;
      align-items: center;
      min-height: 3.2rem;
      width: fit-content;
      max-width: 100%;
      padding: 0.7rem 1rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.045);
      color: var(--accent);
      font-size: 1.35rem;
      font-weight: 900;
      margin-bottom: 1.8rem;
      text-transform: uppercase;
      overflow-wrap: anywhere;
    }

    h1{
      max-width: 82rem;
      color: var(--text);
      font-size: clamp(5.2rem, 9vw, 9.6rem);
      line-height: 0.95;
    }

    h3{
      max-width: 62rem;
      color: var(--cyan);
      font-size: clamp(2.3rem, 3.2vw, 4rem);
      line-height: 1.08;
      margin: 1.8rem 0;
    }

    .hero-summary {
      max-width: 66rem;
      color: var(--muted);
      font-size: 1.9rem;
      line-height: 1.65;
    }

    .hero-actions{
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.2rem;
      margin-top: 3.2rem;

      .button{
        min-width: 17.4rem;
      }
    }
  }

  .hero-portrait{
    position: relative;
    width: min(100%, 52rem);
    margin: 0 0 0 auto;
    padding: 0;
    border: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    display: flex;
    align-items: flex-end;
    justify-content: center;

    &:before{
      content: none;
    }

    &:after{
      content: none;
    }

    img{
      display: block;
      width: 100%;
      height: auto;
      border-radius: 0;
      object-fit: contain;
      object-position: center bottom;
      filter:
        saturate(0.98)
        contrast(1.04)
        drop-shadow(0 3.2rem 3.8rem rgba(0, 0, 0, 0.34));
    }
  }

  .social-media{
    width: min(100%, 72rem);
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.7rem;
    margin-top: 2.2rem;

    a{
      display: inline-flex;
      align-items: center;
      justify-content: flex-start;
      min-height: 4.8rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.035)),
        var(--card-bg);
      color: var(--text);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
      transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;

      &:hover{
        transform: translateY(-3px);
        border-color: var(--border-strong);
        background: var(--card-bg-strong);
        box-shadow: 0 1.4rem 3.2rem var(--shadow), inset 0 1px 0 rgba(255, 255, 255, 0.1);
      }
    }

    a:not(.social-handle):not(.text-link){
      width: 4rem;
    }

    .social-handle{
      gap: 0.75rem;
      padding: 0.7rem 0.85rem;
      font-size: 1.16rem;
      font-weight: 850;
      line-height: 1;
      white-space: nowrap;
    }

    .handle-icon{
      flex: 0 0 auto;
      display: grid;
      place-items: center;
      width: 2.9rem;
      height: 2.9rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface);
    }

    .text-link{
      padding: 0 1.3rem;
      font-size: 1.3rem;
      font-weight: 800;
    }

    img{
      width: 1.75rem;
      max-height: 1.75rem;
      filter: var(--icon-filter);
    }
  }

  @media(max-width: 960px){
    padding-top: 13rem;
    grid-template-columns: 1fr;
    gap: 4rem;

    .hero-text{
      max-width: 76rem;

      &:before{
        left: -1.4rem;
      }
    }

    .hero-portrait{
      width: min(100%, 40rem);
      margin: 0;
    }
  }

  @media(max-width: 600px){
    padding-top: 11rem;
    gap: 3.2rem;

    .hero-text{
      max-width: 100%;

      &:before{
        display: none;
      }

      h1{
        font-size: clamp(4.4rem, 13vw, 5.2rem);
      }

      h3{
        font-size: 2.4rem;
      }

      .hero-summary{
        font-size: 1.7rem;
        max-width: 100%;
      }

      .hero-actions{
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.9rem;
        max-width: 100%;

        .button{
          width: 100%;
          min-width: 0;
          min-height: 4.4rem;
          padding: 0 1.2rem;
          font-size: 1.35rem;
        }
      }
    }

    .hero-portrait{
      width: min(100%, 38rem);
    }

    .social-media{
      gap: 0.6rem;
      grid-template-columns: repeat(2, minmax(0, 1fr));

      a{
        min-height: 4.2rem;
      }

      a:not(.social-handle):not(.text-link){
        width: 3.8rem;
      }

      .social-handle{
        gap: 0.6rem;
        padding: 0.6rem 0.8rem;
        font-size: 1.15rem;
      }

      .handle-icon{
        width: 2.6rem;
        height: 2.6rem;
      }

      .social-handle:last-child:nth-child(odd){
        grid-column: 1 / -1;
        justify-content: center;
      }

      .text-link{
        padding: 0 1rem;
        font-size: 1.2rem;
      }
    }

  }
`
