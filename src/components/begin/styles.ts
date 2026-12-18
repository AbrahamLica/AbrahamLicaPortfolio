import styled, { keyframes } from 'styled-components';
import { ContainerProps } from '../../GlobalStyles';

const typing = keyframes`
  0% {
    width: 0;
  }
  100% {
    width: 100%;
  }
`;

const blinkCaret = keyframes`
  0% {
    border-color: transparent;
  }
  50% {
    border-color: black;
  }
  100% {
    border-color: transparent;
  }
`;

export const ContainerMain = styled.div`
  margin-top: max(11rem, 16vh);
  margin-bottom: 50px;
  width: 90%;
  max-width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  box-sizing: border-box;
  /* background-color: red; */

  @media (max-width: 1270px) {
    display: flex;
    flex-direction: column-reverse;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;
  }
`;

export const containerBegin = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex: 1 1 0;
  min-width: 0;
  width: auto;
  max-width: 100%;
  margin-right: 0;

  @media (max-width: 1270px) {
    margin: 0;
    width: 100%;
    flex: none;
  }
`;

export const textoDigitando = styled.div`
  white-space: nowrap;
  overflow: hidden;
  border-right: 2px solid black;
  color: black;
  text-align: center;
  display: inline-block;
  animation: ${typing} 2s steps(50) forwards, ${blinkCaret} 0.3s step-end infinite;
  width: 100%;
  max-width: 100%;
  padding-top: 3px;
  box-sizing: border-box;

  & > span {
    font-weight: 500;
    font-family: 'Parisienne';
    font-size: clamp(2.4rem, 5.4vw, 6.2rem);
    letter-spacing: clamp(1px, 0.25vw, 4px);
    display: block;
    max-width: 100%;
  }

  & > span:nth-child(2) {
    font-family: 'Roboto', sans-serif;
    font-size: clamp(0.78rem, 1.45vw, 1.7rem);
    font-weight: 200;
    color: black;
    letter-spacing: clamp(0.5px, 0.18vw, 3px);
    margin-top: 20px;
    white-space: nowrap;
  }

  @media (max-width: 1270px) {
    margin-top: 2rem;

    & > span {
      font-size: clamp(2.6rem, 10vw, 5.5rem);
    }

    & > span:nth-child(2) {
      font-size: clamp(0.85rem, 2.4vw, 1.5rem);
    }
  }

  @media (max-width: 810px) {
    animation: none;
    border: none;
    white-space: normal;

    & > span:nth-child(2) {
      white-space: normal;
    }
  }

  @media (max-width: 375px) {
    & > span {
      font-size: 2.4rem;
    }

    & > span:nth-child(2) {
      font-size: 0.85rem;
      letter-spacing: 1px;
    }
  }
`;

export const ContainerSocialMedias = styled.div<ContainerProps>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 30px 0;
  width: 100%;
  max-width: 100%;
  flex-wrap: wrap;
  gap: 12px;
  box-sizing: border-box;
  /* background-color: red; */

  @media (max-width: 620px) {
    flex-direction: column;
    align-items: center;
    justify-content: start;
  }
`;

export const ContainerSocialMedia = styled.div<ContainerProps>`
  display: inline-flex;
  align-items: center;
  justify-content: start;
  width: auto;
  transition: transform 0.3s ease-in-out;
  /* background-color: blue; */
  flex: 1;

  img {
    transition: transform 0.2s ease-in-out;
  }

  p {
    transition: transform 0.2s ease-in-out;
  }

  &:hover img {
    transform: scale(1.1);
  }

  &:hover p {
    transform: scale(1.1);
  }

  @media (max-width: 1000px) {
    margin: 0 2rem;
  }

  @media (max-width: 620px) {
    width: 150px;
    align-items: center;
    justify-content: start;
    margin: 10px 0;
    text-decoration: none;
  }
`;

export const Img = styled.img<ContainerProps>`
  width: min(28rem, 32vw);
  max-width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 50%;
  flex-shrink: 0;

  @media (max-width: 1270px) {
    width: min(20rem, 70vw);
  }

  @media (max-width: 375px) {
    width: min(15rem, 70vw);
  }
`;

export const Icon = styled.img<ContainerProps>`
  width: 6rem;

  @media (max-width: 2560px) {
    width: 4rem;
  }

  @media (max-width: 1870px) {
    width: 3rem;
  }

  @media (max-width: 1420px) {
    width: 2.5rem;
  }

  @media (max-width: 750px) {
    width: 1.7rem;
  }
`;

export const TextSocialMedia = styled.p<ContainerProps>`
  margin-left: 20px;
  text-decoration: none;
  color: black;
  font-size: 1.4rem;

  @media (max-width: 720px) {
  }
`;
