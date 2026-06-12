import styled from "styled-components";

export const Container = styled.div`
  max-width: 74rem;
  margin: 3rem auto 0;
  display: grid;
  place-items: center;

  h2{
    color: var(--text);
    font-size: 2.4rem;
    margin-bottom: 1.6rem;
    text-align: center;
  }

  form{
    display: grid;
    gap: 1rem;
    width: 100%;

    input, textarea{
      width: 100%;
      border: 1px solid var(--border);
      border-radius: 8px;
      outline: none;
      background: var(--card-bg);
      color: var(--text);
      font-size: 1.55rem;
      font-weight: 700;
      padding: 1.4rem 1.6rem;
      transition: border-color 0.2s ease, background 0.2s ease;

      &::placeholder{
        color: var(--soft);
      }

      &:focus{
        border-color: var(--border-strong);
        background: var(--card-bg-strong);
      }
    }

    textarea{
      min-height: 16rem;
      overflow-y: auto;
      resize: vertical;
    }

    button{
      justify-self: center;
      min-width: 19rem;
      padding: 1.25rem 2rem;
      text-transform: uppercase;
    }
  }
`

export const ContainerSucces = styled.div`
  max-width: 54rem;
  margin: 3rem auto 0;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: var(--card-bg);
  padding: 2.4rem;
  text-align: center;

  h3{
    color: var(--text);
    font-size: 2.2rem;
    margin-bottom: 1.2rem;
  }

  button{
    padding: 1rem 1.6rem;
    text-transform: uppercase;
  }
`
