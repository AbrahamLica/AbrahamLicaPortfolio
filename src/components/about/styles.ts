import { styled } from 'styled-components';

export const MainContainer = styled.div`
  width: 90%;
  max-width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  box-sizing: border-box;

  @media (max-width: 1270px) {
    flex-direction: column-reverse;
  }
`;

export const IntroductionContainer = styled.div`
  width: 50%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;

  @media (max-width: 1420px) {
    & > p:nth-child(2) {
      font-size: 1.4rem;
    }
  }

  @media (max-width: 1270px) {
    width: 90%;
    align-items: center;
    justify-content: center;

    p {
      text-align: center;
    }
  }

  @media (max-width: 450px) {
    p {
      text-align: start;
    }
  }
`;

export const ImgContainer = styled.div`
  width: min(28rem, 32vw);
  height: min(28rem, 32vw);
  max-width: 100%;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;

  @media (max-width: 1270px) {
    margin-bottom: 3rem;
    width: min(20rem, 70vw);
    height: min(20rem, 70vw);
  }

  @media (max-width: 375px) {
    width: min(15rem, 70vw);
    height: min(15rem, 70vw);
  }
`;

export const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
`;

export const IconLang = styled.img`
  width: 50px;
  transition: transform 0.2s ease-in-out;
  margin: 0 10px;
  cursor: pointer;

  &:hover {
    transform: scale(1.1);
  }
`;

// export const Img = styled.img<ContainerProps>`
//   width: 40rem;
//   object-fit: cover;
//   border-radius: 50%;
//   height: auto;
//   aspect-ratio: 1;

//   @media (max-width: 2260px) {
//     width: 30rem;
//   }

//   @media (max-width: 1550px) {
//     width: 25rem;
//   }

//   @media (max-width: 1420px) {
//     /* width: 25rem; */
//   }

//   @media (max-width: 375px) {
//     width: 15rem;
//   }
// `;
