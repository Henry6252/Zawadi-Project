import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 15px;
  }
`;

export const SchoolCard = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (max-width: 768px) {
    padding: 15px;
  }
`;

export const SchoolDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

export const SchoolName = styled.h3`
  margin: 0;
  font-size: 1.6em;
  color: #333;
`;

export const SchoolInfo = styled.p`
  margin: 5px 0;
  font-size: 16px;
  color: #555;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

export const IconContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
`;

export const Icon = styled.div`
  cursor: pointer;
  color: #007bff;
  transition: color 0.3s, transform 0.2s;

  &:hover {
    color: #0056b3;
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;