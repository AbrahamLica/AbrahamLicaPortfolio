import styled from 'styled-components';

export const ContainerProjects = styled.div`
  width: 100%;
  max-width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40px;
  box-sizing: border-box;
  min-width: 0;

  @media (max-width: 1000px) {
    flex-direction: column;
    border-bottom: 1px solid #1212123d;
  }
`;
