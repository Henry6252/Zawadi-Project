// styles.js
import styled from 'styled-components';

export const SectionContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 60px 30px;
  background: linear-gradient(135deg, rgba(16, 13, 40, 0.8), rgba(16, 13, 40, 0.5));
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: left;

  @media screen and (max-width: 768px) {
    flex-direction: column;
    padding: 30px 20px;
    text-align: center;
  }
`;

export const TextContainer = styled.div`
  flex: 1;
  color: white;
  text-align: left;
  margin-right: 20px;

  @media screen and (max-width: 768px) {
    margin-right: 0;
    margin-bottom: 20px;
  }
`;

export const VideoContainer = styled.div`
  flex: 1;
  position: relative;
  margin-left: 20px;

  @media screen and (max-width: 768px) {
    margin-left: 0;
  }
`;

export const Title = styled.h2`
  font-weight: bold;
  font-size: 28px;
  margin-bottom: 10px;
  line-height: 1.5;
  color: #00EFFF;

  @media screen and (max-width: 768px) {
    font-size: 24px;
  }
`;

export const Description = styled.p`
  font-size: 18px;
  color: white;
  line-height: 1.6;
  margin-bottom: 4px;

  @media screen and (max-width: 768px) {
    font-size: 16px;
  }
`;

export const Thumbnail = styled.img`
  width: 100%;
  height: auto;
  cursor: pointer;
  border-radius: 10px;
  border: 8px solid white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
`;

export const PlayButton = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 64px;
  color: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: rgba(255, 255, 255, 1);
  }

  @media screen and (max-width: 768px) {
    font-size: 48px;
  }
`;
