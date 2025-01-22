import styled from 'styled-components';
import { FaCheck, FaTimes } from 'react-icons/fa';

// Styled Components

export const Container = styled.div`
  padding: 40px;
  background-color: #f4f4f4;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Header = styled.h2`
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 2rem;
  font-weight: 700;
`;

export const StudentHeader = styled.h3`
  text-align: center;
  color: #555;
  margin-top: 20px;
  margin-bottom: 15px;
  font-size: 1.5rem;
  font-weight: 600;
`;

export const TableWrapper = styled.div`
  width: 100%;
  max-width: 1200px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 40px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Thead = styled.thead`
  background-color: #007bff;
  color: #fff;
`;

export const Th = styled.th`
  padding: 15px;
  text-align: left;
  font-size: 1.1rem;
  font-weight: 600;
`;

export const Tbody = styled.tbody`
  color: #333;
`;

export const Tr = styled.tr`
  &:nth-child(even) {
    background-color: #f2f2f2;
  }
`;

export const Td = styled.td`
  padding: 15px;
  text-align: left;
  vertical-align: middle;
  font-size: 1rem;
`;

export const Loader = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
`;

export const StatusIcon = ({ status }) => {
  return status === 'Present' ? (
    <FaCheck color="green" />
  ) : (
    <FaTimes color="red" />
  );
};
