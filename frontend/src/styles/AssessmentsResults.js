import styled from 'styled-components';

export const ResultsContainer = styled.div`
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
`;

export const SectionTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 20px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  margin-bottom: 20px;
`;

export const Button = styled.button`
  padding: 10px 20px;
  margin-right: 10px;
  background-color: ${({ isActive }) => (isActive ? '#007bff' : '#e0e0e0')};
  color: ${({ isActive }) => (isActive ? '#fff' : '#000')};
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
    color: #fff;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
`;

export const TableHead = styled.thead`
  background-color: #007bff;
  color: #fff;
`;

export const TableRow = styled.tr``;

export const TableHeader = styled.th`
  padding: 10px;
  text-align: left;
`;

export const TableBody = styled.tbody``;

export const TableData = styled.td`
  padding: 10px;
  border-bottom: 1px solid #e0e0e0;
`;
