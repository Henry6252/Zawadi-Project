// styles/LayoutStyles.js
import styled from 'styled-components';

export const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  position: relative;
`;

export const ContentContainer = styled.div`
  flex-grow: 1;
  padding: 16px;
  transition: margin-left 0.3s ease;
  
  /* Responsive margins based on screen size and sidebar state */
  margin-left: ${({ isOpen }) => (isOpen ? '60px' : '60px')};
  
  @media (min-width: 768px) {
    padding: 20px;
    margin-left: ${({ isOpen }) => (isOpen ? '200px' : '60px')};
  }
  
  @media (min-width: 1024px) {
    margin-left: ${({ isOpen }) => (isOpen ? '250px' : '60px')};
  }
`;

// Add these components for better control of the sidebar
export const SidebarContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  background-color: #fff;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  transition: width 0.3s ease;
  overflow-x: hidden;
  
  /* Responsive width based on state and screen size */
  width: ${({ isOpen }) => (isOpen ? '60px' : '60px')};
  
  @media (min-width: 768px) {
    width: ${({ isOpen }) => (isOpen ? '200px' : '60px')};
  }
  
  @media (min-width: 1024px) {
    width: ${({ isOpen }) => (isOpen ? '250px' : '60px')};
  }
`;

export const MainContent = styled.main`
  width: 100%;
`;