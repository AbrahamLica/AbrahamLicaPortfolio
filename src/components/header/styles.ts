import styled from 'styled-components';

export const mainContainerHeader = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  display: flex;
  width: 100%;
  max-width: 100%;
  padding: 5px 12px;
  min-height: 10vh;
  background-color: white;
  box-sizing: border-box;
`;

export const container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 100%;
  padding: 15px 8px;
  box-sizing: border-box;
  gap: 12px;

  /* @media (max-width: 870px) {
    justify-content: center;
  } */
`;

export const ContainerRight = styled.div`
  display: flex;
  width: auto;
  flex-shrink: 0;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;

  @media (max-width: 870px) {
    width: auto;
    margin-left: auto;
  }
`;

export const menu = styled.p`
  font-family: 'Parisienne';
  font-size: 3rem;
`;
